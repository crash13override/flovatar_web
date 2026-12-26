import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./react-dom-AYXXukc-.js";
import { t as i } from "./lib-CvC0QcIM.js";
import { s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { a as o, s } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as c } from "./CopyableText-CQapvaMr-D1taQMxE.js";
import { t as l } from "./Link-BdDilT2T-DMIr4JeY.js";
import { t as u } from "./QrCode-DfzyyKYn-tzqnp3km.js";
import { n as d } from "./EmailInputForm-BBdeNs8i-D5pASSJ4.js";
import { P as f, k as p, st as m } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as h } from "./useI18n-DcrALJcG-Z5Ty3kFO.js";
import { A as g, I as _, N as v, O as ee, T as y, k as te, x as b } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { c as ne, s as x } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as S } from "./WalletCards-DH1rqayz-CRUMfETC.js";
import { a as re, h as ie, l as ae } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { t as C } from "./wallet-connect-rMnM1V_M-BrNli6JR.js";
import { i as w, n as T, t as E } from "./styles-BxakkdS2-BeVg2Jyh.js";
import { i as D } from "./Screen-BtnmuRv2-0ezmJTxB.js";
// node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
var O = /* @__PURE__ */ e(t(), 1), k = /* @__PURE__ */ e(r(), 1), A = n();
function j(e) {
	return typeof e == "object" ? e.key : e;
}
function M(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// node_modules/@tanstack/virtual-core/dist/esm/utils.js
function N(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = e();
		return (o.length !== r.length || o.some((e, t) => r[t] !== e)) && (r = o, i = t(...o), n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1), i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function P(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var F = (e, t) => Math.abs(e - t) < 1.01, I = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
};
// node_modules/@tanstack/virtual-core/dist/esm/scroll-classifier.js
function L({ offset: e, isScrolling: t, elementMax: n, holdOffset: r, scrollOffset: i, pendingWrite: a, clampedMaxAtWrite: o, ownWriteAt: s }) {
	return t && a === null && e === i ? "spurious" : a !== null && Math.abs(e - a.target) < 1.5 ? "readBack" : a !== null && !a.smooth && n !== null && a.target > n + r + .5 && Math.abs(e - (n + r)) < 1.5 || a !== null && !a.smooth && a.lowMaxes?.some((t) => Math.abs(e - t) < 1.5) ? "clampedReadBack" : o !== null && Math.abs(e - o) < 1.5 ? "clampedEcho" : !t && s !== null && Math.abs(e - s) < 1.5 ? "restEcho" : "external";
}
var R = (e) => e === "smooth" || e === "smoothFinishing";
function oe({ kind: e, offset: t, command: n, target: r }) {
	let i, a = () => i ??= r();
	return e !== "spurious" && e !== "readBack" && e !== "clampedReadBack" && n?.index != null && n.phase !== "queued" && !R(n.phase) && !F(t, n.lastTargetOffset) && !F(t, a()) && (e !== "restEcho" || a() === n.lastTargetOffset) && e !== "clampedEcho";
}
var z = 40;
function B(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < z;) n--;
	if (n < 0) return !1;
	let r = e[n], i = n - 1;
	for (; i >= 0 && r.t - e[i].t < z;) i--;
	if (i < 0) return !1;
	let a = e[i], o = (t.offset - r.offset) / (t.t - r.t), s = (r.offset - a.offset) / (r.t - a.t);
	return o * s >= 0 && Math.abs(o) >= 2 * Math.abs(s) && Math.abs(o) - Math.abs(s) >= .8;
}
function V(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < z;) n--;
	if (n < 0) return !1;
	let r = e[n];
	return Math.abs(t.offset - r.offset) / (t.t - r.t) >= .05;
}
// node_modules/@tanstack/virtual-core/dist/esm/ios-gesture.js
var H, U = () => {
	if (H !== void 0) return H;
	if (typeof navigator > "u") return H = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return H = !0;
	let e = navigator.maxTouchPoints;
	return H = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, W, se = () => W === void 0 ? W = U() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("overflow-anchor: auto") : W, ce = () => !U() || se(), G, K = () => {
	if (G !== void 0) return G;
	if (typeof navigator > "u") return G = !1;
	let e = navigator.userAgent;
	return G = /AppleWebKit/.test(e) && !/Chrome|Chromium|Android|jsdom|HappyDOM/.test(e);
}, q = {
	capture: !0,
	passive: !0
}, le = class {
	constructor(e) {
		this.host = e, this._touch = null, this.inMotion = () => this._touch !== null && this._touch.phase !== "lateFling", this.dragging = () => this._touch?.phase === "down" && this._touch.moved, this.tail = () => this._touch?.phase === "tail" ? this._touch.moved ? "fling" : "tap" : null, this.onScroll = ({ isScrolling: e, ownReadBack: t, moved: n, external: r }) => (e && this._touch?.phase === "tail" ? this._openTail(this._touch.moved || !t, !1) : this._touch?.phase === "lateFling" && (this.host.now() > this._touch.until ? this._touch = null : r && e && n && this._openTail(!0, !1)), !t && e && n && this._touch?.phase === "down" ? (this._touch.moved = !0, !0) : !1), this.touchStart = () => {
			this.end(), this._touch = {
				phase: "down",
				moved: !1
			};
		}, this.touchEnd = () => {
			let e = this._touch?.phase === "down" && this._touch.moved;
			this.end(), this._openTail(e, e);
		}, this.end = () => {
			let e = this.host.getWindow();
			this._touch?.phase === "tail" && e != null && e.clearTimeout(this._touch.timerId), this._touch = null;
		}, this.listen = (e) => {
			let t = () => this.touchStart(), n = () => this.touchEnd();
			return e.addEventListener("touchstart", t, q), e.addEventListener("touchend", n, q), e.addEventListener("touchcancel", n, q), () => {
				e.removeEventListener("touchstart", t, q), e.removeEventListener("touchend", n, q), e.removeEventListener("touchcancel", n, q), this.end();
			};
		}, this._openTail = (e, t) => {
			let n = this.host.getWindow();
			if (n == null) return;
			this.end();
			let r = {
				phase: "tail",
				moved: e,
				awaitingFling: t,
				timerId: n.setTimeout(() => {
					this.host.tailStillMoving() ? this._openTail(r.moved, r.awaitingFling) : (this._touch = r.awaitingFling ? {
						phase: "lateFling",
						until: this.host.now() + 1e3
					} : null, this.host.onTailClosed());
				}, 150)
			};
			this._touch = r;
		};
	}
	get touch() {
		return this._touch;
	}
}, J = (e) => {
	let { clientWidth: t, clientHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, Y = (e) => {
	let t = /* @__PURE__ */ new Set();
	return {
		schedule: (n) => {
			let r = e.requestAnimationFrame(() => {
				t.delete(r), n();
			});
			t.add(r);
		},
		cancel: () => {
			t.forEach((t) => e.cancelAnimationFrame(t)), t.clear();
		}
	};
}, ue = (e) => e, de = (e) => {
	let t = e.overscan * Math.max(e.lanes ?? 1, 1), n = Math.max(e.startIndex - t, 0), r = Math.min(e.endIndex + t, e.count - 1) - n + 1, i = Array(r);
	for (let e = 0; e < r; e++) i[e] = n + e;
	return i;
}, fe = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(J(n)), !r.ResizeObserver) return () => {};
	let a = Y(r), o = new r.ResizeObserver(() => {
		let t = () => {
			i(J(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? a.schedule(t) : t();
	});
	return o.observe(n, { box: "content-box" }), () => {
		o.unobserve(n), a.cancel();
	};
}, pe = { passive: !0 }, me = typeof window > "u" || "onscrollend" in window, he = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && me, o = 0, s = a ? null : I(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, pe), a && r.addEventListener("scrollend", u, pe), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, ge = (e, t) => he(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), _e = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, ve = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i;
	let { scrollElement: a, options: o } = r, s = e + t, c = o.horizontal && o.isRtl && a !== null && "ownerDocument" in a;
	(i = a?.scrollTo) == null || i.call(a, {
		[o.horizontal ? "left" : "top"]: c ? -s : s,
		behavior: n
	});
}, ye = (e, t) => e === "smooth" ? t ? "smoothLanded" : "smooth" : "instant", X = (e) => e?.phase === "smooth" || e?.phase === "smoothLanded";
function be(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var xe = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.elementKeys = /* @__PURE__ */ new WeakMap(), this.itemSizeCacheVersion = 0, this.builtMeasurementOptions = null, this.builtItemSizeCacheVersion = -1, this.pendingResizes = [], this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.initialMeasurementsCacheApplied = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this._holdOffset = 0, this._wheelTimer = null, this._edgeFlushFrame = null, this._reportedOverscroll = !1, this._trailing = 0, this._drawnListEnd = 1e400, this._iosGesture = new le({
			getWindow: () => this.targetWindow,
			now: () => this.now(),
			tailStillMoving: () => {
				let e = this.scrollState;
				if (e?.phase !== "queued" || this.pendingWrite !== null) return !1;
				let t = this._readElementOffset();
				return t === null || this._lastElementOffset === null || Math.abs(t - this._lastElementOffset) < 1 ? !1 : (this._lastElementOffset = t, e.samples = [...e.samples ?? [], {
					t: this.now(),
					offset: t
				}], !0);
			},
			onTailClosed: () => {
				let e = this.scrollState;
				e?.phase === "queued" && V(e.samples ?? []) && (this.scrollState = null), this._flushHoldIfReady(!0), this._writeAwaitingCommand(), this._retryClampedAdjustment();
			}
		}), this._lastElementOffset = null, this.pendingWrite = null, this._ownWriteAt = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this._resizeBatch = null, this._dropQueued = !1, this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = null, n = !1, r = !1, i = /* @__PURE__ */ new Set(), a = () => {
				if (e) return e;
				let r = this.targetWindow;
				if (!r || !r.ResizeObserver) return null;
				let i = t = Y(r);
				return e = new r.ResizeObserver((e) => {
					let t = () => {
						let t = { sync: !1 };
						this._resizeBatch = t;
						try {
							e.forEach(o);
						} finally {
							this._resizeBatch = null, t.notify && (this.notify(t.sync), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment(), this.measureElement(null));
						}
					};
					if (this.options.useAnimationFrameWithResizeObserver) i.schedule(t);
					else {
						n = !0;
						try {
							t();
						} finally {
							n = !1;
						}
					}
				});
			}, o = (e) => {
				let t = e.target, n = this.indexFromElement(t);
				if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
				else {
					this.observer.unobserve(t);
					for (let [e, n] of this.elementsCache) if (n === t) {
						this.elementsCache.delete(e);
						break;
					}
				}
			};
			return {
				disconnect: () => {
					var n;
					(n = a()) == null || n.disconnect(), t?.cancel(), i.clear(), r = !1, e = null, t = null;
				},
				observe: (o) => {
					let s = a();
					s && (n ? (i.add(o), r || (r = !0, t?.schedule(() => {
						r = !1, i.forEach((t) => {
							t.isConnected && e?.observe(t, { box: "border-box" });
						}), i.clear();
					}))) : s.observe(o, { box: "border-box" }));
				},
				unobserve: (e) => {
					var t;
					i.delete(e), (t = a()) == null || t.unobserve(e);
				},
				isDelivering: () => n,
				asDelivery: (e) => {
					let t = n;
					n = !0;
					try {
						e();
					} finally {
						n = t;
					}
				}
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: ue,
				rangeExtractor: de,
				onChange: () => {},
				measureElement: _e,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => j(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || be(e, o, l, t.getItemKey)) && (i = u);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = null;
			if (r && this.scrollOffset !== null && !this._awaitingCommandReadBack()) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: s } = this.options, c = 0;
				for (; c < a && s(c) !== e;) c++;
				if (c < a) {
					let e = n[c];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (o = n - this.scrollOffset, this.scrollOffset = n);
					}
				}
			}
			i ? this.pendingScrollAnchor = {
				kind: "follow",
				behavior: i
			} : o !== null && (this._canWriteScroll() ? this.pendingScrollAnchor = {
				kind: "anchor",
				delta: o
			} : (this._holdOffset += o, this._followAnchor(o)));
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = N(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: !1,
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			var e;
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, (e = this._momentumStop) == null || e.restore(), this._momentumStop = null, this.isScrolling = !1, this.scrollDirection = null, this._holdOffset = 0, this.targetWindow && (this._wheelTimer !== null && this.targetWindow.clearTimeout(this._wheelTimer), this._edgeFlushFrame !== null && this.targetWindow.cancelAnimationFrame(this._edgeFlushFrame)), this._wheelTimer = null, this._edgeFlushFrame = null, this._reportedOverscroll = !1, this._trailing = 0, this._clampedAdjustment = null, this.pendingWrite = null, this._ownWriteAt = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				});
				let t = !1;
				if (this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify(), t && this.measureElement(null);
				})), t = !0, this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					let n = t ? this._elementMaxScrollOffset() : null;
					this._readTrailing(n);
					let r = this._reportedOverscroll;
					this._reportedOverscroll = e < 0 || n !== null && e > n + 1;
					let i = e;
					this._lastElementOffset = i, e = this._toLayoutOffset(e);
					let a = this._classifyScrollEvent(e, t, n);
					if (a === "spurious") return;
					a === "readBack" ? e = this.pendingWrite.target : a === "clampedReadBack" && this.scrollState?.index != null && e < this.getMaxScrollOffset() - 1.5 ? this.scrollState.lastTargetOffset = e : oe({
						kind: a,
						offset: e,
						command: this.scrollState,
						target: () => this.getScrollStateTarget(this.scrollState)
					}) && (this.scrollState = null), this.pendingWrite = null, a === "readBack" || a === "clampedReadBack" || a === "clampedEcho" ? this._ownWriteAt = e : a !== "restEcho" && (this._ownWriteAt = null), this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null);
					let o = this.getScrollOffset(), s = this.scrollDirection;
					this.scrollDirection = t ? o === e ? this.scrollDirection : o < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t;
					let c = this.scrollState;
					if (c?.phase === "queued" && a === "external" && t) {
						if (r || this._reportedOverscroll) c.samples = [];
						else {
							let e = this.now();
							c.samples = [...(c.samples ?? []).filter((t) => e - t.t <= 200), {
								t: e,
								offset: i
							}], (s !== null && this.scrollDirection !== s || B(c.samples)) && (this.scrollState = null);
						}
					}
					this._iosGesture.onScroll({
						isScrolling: t,
						ownReadBack: a === "readBack",
						moved: e !== o,
						external: a === "external" && this.scrollState?.phase !== "smooth" && this.scrollState?.phase !== "smoothFinishing"
					}) && this.scrollState?.phase === "queued" && (this.scrollState = null), this._flushHoldIfReady(!0), this._flushHoldAtTop(), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement) {
					let e = this.scrollElement;
					if (this.unsubs.push(this._iosGesture.listen(e)), K()) {
						let t = () => {
							let e = this.targetWindow;
							e !== null && (this._wheelTimer !== null && e.clearTimeout(this._wheelTimer), this._wheelTimer = e.setTimeout(() => {
								this._wheelTimer = null, this._flushHoldIfReady(!0), this._retryClampedAdjustment();
							}, 150), this._flushHoldAtTop());
						};
						e.addEventListener("wheel", t, pe), this.unsubs.push(() => e.removeEventListener("wheel", t));
					}
				}
				this._scrollToOffset(this.getScrollOffset()), this._readTrailing(this._elementMaxScrollOffset()), this.maybeNotify();
			}
			this._noteClampMax();
			let t = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled && (t.kind === "anchor" ? this._canWriteScroll() ? X(this.scrollState) && !this._landedBeforeAnchor(this.scrollState, t.delta) || (this._followAnchor(t.delta), this._scrollToOffset(this.getScrollOffset())) : (this._holdOffset += t.delta, this._followAnchor(t.delta), this.notify(!1)) : this.scrollToEnd({ behavior: t.behavior })), this._flushHoldIfReady(!1), this._retryClampedAdjustment();
		}, this._classifyScrollEvent = (e, t, n) => L({
			offset: e,
			isScrolling: t,
			elementMax: n,
			holdOffset: this._holdOffset,
			scrollOffset: this.scrollOffset,
			pendingWrite: this.pendingWrite,
			clampedMaxAtWrite: this._clampedAdjustment?.maxAtWrite ?? null,
			ownWriteAt: this._ownWriteAt
		}), this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled || !this._canWriteScroll()) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e));
		}, this._writeAwaitingCommand = () => {
			let e = this.scrollState;
			if (e === null || e.phase !== "queued") return;
			let { behavior: t } = e;
			this.getMeasurements();
			let n = this.getScrollStateTarget(e);
			e.lastTargetOffset = n, this._clampedAdjustment = null, e.phase = ye(t, e.index != null && F(n, this.getScrollOffset())), this._scrollToOffset(n, { behavior: t }), this.scheduleScrollReconcile();
		}, this._readElementOffset = () => {
			let e = this.scrollElement;
			if (e == null) return null;
			let { horizontal: t, isRtl: n } = this.options;
			return typeof e.scrollTop == "number" ? t ? e.scrollLeft * (n && -1 || 1) : e.scrollTop : typeof e.scrollY == "number" ? t ? e.scrollX : e.scrollY : null;
		}, this._canWriteScroll = () => !(U() && this._iosGesture.inMotion()) && !this._reportedOverscroll && this._wheelTimer === null, this._holdAtTop = () => {
			if (this._holdOffset === 0) return !1;
			let e = this._readElementOffset();
			return e !== null && Math.min(e, e + this._holdOffset) < this.options.scrollMargin + 1;
		}, this._flushHoldAtTop = () => {
			let e = this.targetWindow;
			e !== null && this._wheelTimer !== null && this._edgeFlushFrame === null && this._holdAtTop() && (this._edgeFlushFrame = e.requestAnimationFrame(() => {
				this._edgeFlushFrame = e.requestAnimationFrame(() => {
					this._edgeFlushFrame = null, this._wheelTimer !== null && this._holdAtTop() && (e.clearTimeout(this._wheelTimer), this._wheelTimer = null, this._flushHoldIfReady(!0), this._retryClampedAdjustment());
				});
			}));
		}, this._flushHoldIfReady = (e) => {
			if (this._holdOffset === 0 || !this.scrollElement || !this.options.enabled || !this._canWriteScroll() || this.scrollState?.phase === "smooth") return;
			this._holdOffset = 0, this.scrollOffset !== null && this.scrollOffset < 0 && (this.scrollOffset = 0), this.notify(e);
			let t = this.getCommandWrittenOffset() ?? this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(t), this._scrollToOffset(t);
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset(this) : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = N(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = N(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], (e, t) => {
			let { count: n, paddingStart: r, scrollMargin: i, getItemKey: a, enabled: o, lanes: s, laneAssignmentMode: c, gap: l } = e;
			this.builtMeasurementOptions = e, this.builtItemSizeCacheVersion = t, this.pendingResizes = [];
			let u = this.itemSizeCache;
			if (!o) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.initialMeasurementsCacheApplied = !1, [];
			if (this.laneAssignments.size > n) for (let e of this.laneAssignments.keys()) e >= n && this.laneAssignments.delete(e);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), !this.initialMeasurementsCacheApplied && this.measurementsCache.length === 0 && !this.lanesSettling && (this.initialMeasurementsCacheApplied = !0, this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let d = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === n && (this.lanesSettling = !1), s === 1) {
				let e = n * 2, t = this._singleLaneMeasurements?.flat;
				if (!t || t.length < e) {
					let n = new Float64Array(e);
					t && d > 0 && n.set(t.subarray(0, d * 2)), t = n;
				}
				let o = d === 0 ? Array(n) : this._singleLaneMeasurements.items.slice(), s;
				if (d === 0) s = r + i;
				else {
					let e = d - 1;
					s = t[e * 2] + t[e * 2 + 1] + l;
				}
				for (let e = d; e < n; e++) {
					let n = a(e);
					o[e] = n;
					let r = u.get(n), i = typeof r == "number" ? r : this.options.estimateSize(e);
					t[e * 2] = s, t[e * 2 + 1] = i, s += i + l;
				}
				this._singleLaneMeasurements = {
					flat: t,
					items: o
				};
				let c = M(o, t);
				return this.measurementsCache = c, c;
			}
			let f = this.measurementsCache.slice(0, d), p = Array(s).fill(void 0), m = new Float64Array(s), h = 0;
			for (let e = 0; e < d; e++) {
				let t = f[e];
				t && (p[t.lane] === void 0 && h++, p[t.lane] = e, m[t.lane] = t.end);
			}
			for (let e = d; e < n; e++) {
				let t = a(e), n = this.laneAssignments.get(e), o, d, g = c === "estimate" || u.has(t);
				if (n !== void 0 && this.options.lanes > 1) {
					o = n;
					let e = p[o], t = e === void 0 ? void 0 : f[e];
					d = t ? t.end + l : r + i;
				} else if (h === s) {
					let t = 0, n = m[0], r = p[0];
					for (let e = 1; e < s; e++) {
						let i = m[e];
						(i < n || i === n && p[e] < r) && (t = e, n = i, r = p[e]);
					}
					o = t, d = n + l, g && this.laneAssignments.set(e, o);
				} else o = e % this.options.lanes, d = r + i, g && this.laneAssignments.set(e, o);
				let _ = u.get(t), v = typeof _ == "number" ? _ : this.options.estimateSize(e), ee = d + v;
				f[e] = {
					index: e,
					start: d,
					size: v,
					end: ee,
					key: t,
					lane: o
				}, p[o] === void 0 && h++, p[o] = e, m[o] = ee;
			}
			return this.measurementsCache = f, f;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.calculateRange = N(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes,
			this._getLayoutTotalSize() + this.options.scrollMargin,
			this._trailing
		], (e, t, n, r, i, a) => {
			if (e.length === 0 || t === 0) return this.range = null, null;
			let o = Math.max(i + a - t, 0);
			return this.range = we(e, t, Math.min(n, o), r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualIndexes = N(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t,
				this.options.lanes
			];
		}, (e, t, n, r, i, a) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n,
			lanes: a
		}), {
			key: !1,
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!X(this.scrollState)) return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.dropDisconnected = () => {
			this.elementsCache.forEach((e, t) => {
				e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
			});
		}, this.measureElement = (e) => {
			if (!e) {
				this.dropDisconnected(), this._dropQueued || (this._dropQueued = !0, queueMicrotask(() => {
					this._dropQueued = !1, this.dropDisconnected();
				}));
				return;
			}
			if (!e.isConnected && !e.getAttribute(this.options.indexAttribute)) {
				let t = this.observer.isDelivering();
				queueMicrotask(() => {
					e.getAttribute(this.options.indexAttribute) ? t ? this.observer.asDelivery(() => this.measureElement(e)) : this.measureElement(e) : this.indexFromElement(e);
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			if (r !== e) {
				r && this.observer.unobserve(r);
				let t = this.elementKeys.get(e);
				t !== void 0 && this.elementsCache.get(t) === e && (this.elementsCache.delete(t), this.observer.unobserve(e)), this.observer.observe(e), this.elementsCache.set(n, e), this.elementKeys.set(e, n);
			}
			e.isConnected && (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.onlyPendingResizesSinceBuild = () => this.itemSizeCacheVersion === this.builtItemSizeCacheVersion + this.pendingResizes.length, this.canShiftFromPendingResizes = () => this.options.lanes === 1 && this._singleLaneMeasurements !== null && this.shouldAdjustScrollPositionOnItemSizeChange === void 0 && !this.lanesChangedFlag && !this.lanesSettling && this.getMeasurementOptions() === this.builtMeasurementOptions && this.onlyPendingResizesSinceBuild(), this.resizeItem = (e, t) => {
			var n;
			if (!this.isIndexInRange(e)) return;
			this.getMeasurementOptions() === this.builtMeasurementOptions && this.onlyPendingResizesSinceBuild() || this.getMeasurements();
			let r = 0;
			if (this._resizeBatch?.sync) {
				if (this.canShiftFromPendingResizes()) for (let t of this.pendingResizes) t.index < e && (r += t.delta);
				else this.getMeasurements();
			}
			let i, a, o, s = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && s != null) o = this.options.getItemKey(e), a = s[e * 2] + r, i = s[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				o = t.key, a = t.start, i = t.size;
			}
			let c = this.itemSizeCache.get(o) ?? i, l = t - c;
			if (l !== 0) {
				let r = this.options.anchorTo === "end" && !X(this.scrollState) && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, s = r ? this._getLayoutTotalSize() : 0, u = this.getScrollOffset(), d = this.itemSizeCache.has(o) ? a + c <= u && this.scrollDirection !== "backward" : a < u, f = !X(this.scrollState) && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? d : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: o,
					start: a,
					size: i,
					end: a + i,
					lane: 0
				}, l, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(o, t), this.itemSizeCacheVersion++, this.pendingResizes.push({
					index: e,
					delta: l
				});
				let p = !1;
				if (this._awaitingCommandReadBack() || (r ? p = this.applyScrollAdjustment(this._getLayoutTotalSize() - s) : f && (p = this.applyScrollAdjustment(l))), this._resizeBatch) {
					this._resizeBatch.notify = !0, (n = this._resizeBatch).sync || (n.sync = p);
					return;
				}
				this.notify(p), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment();
			} else if (this.options.lanes > 1 && !this.options.useCachedMeasurements && !this.laneAssignments.has(e)) {
				let t = this.getMeasurements()[e];
				t && this.laneAssignments.set(e, t.lane);
			}
		}, this.getVirtualItems = N(() => [
			this.getVirtualIndexes(),
			this.getMeasurements(),
			this._holdOffset
		], (e, t, n) => {
			let r = [];
			for (let i = 0, a = e.length; i < a; i++) {
				let a = t[e[i]];
				r.push(n === 0 ? a : {
					...a,
					start: a.start - n,
					end: a.end - n
				});
			}
			return r;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return P(t[Se(0, t.length - 1, r ? (e) => n[e * 2] : (e) => P(t[e]).start, e)]);
		}, this._noteClampMax = () => {
			if (!this._awaitingCommandReadBack()) return;
			let e = this._elementMaxScrollOffset();
			if (e === null) return;
			let t = this.pendingWrite, n = Math.max(e, 0) + this._holdOffset;
			if (n >= t.target) return;
			let r = t.lowMaxes ??= [];
			r[r.length - 1] !== n && r.push(n);
		}, this.getMaxScrollOffset = () => (this._elementMaxScrollOffset() ?? 0) + this._holdOffset, this._toLayoutOffset = (e) => {
			let t = e + this._holdOffset;
			return this.pendingScrollAnchor?.kind === "anchor" && (t += this.pendingScrollAnchor.delta), t;
		}, this._readTrailing = (e) => {
			if (e === null) return;
			let t = e + this.getSize() - this._drawnListEnd;
			this._trailing = t > 0 ? t : 0;
		}, this._elementMaxScrollOffset = () => {
			let e = this.scrollElement;
			if (e === null) return null;
			if ("scrollHeight" in e) return this.options.horizontal ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight;
			if ("document" in e) {
				let t = e.document.documentElement;
				return this.options.horizontal ? t.scrollWidth - e.innerWidth : t.scrollHeight - e.innerHeight;
			}
			return null;
		}, this._momentumStop = null, this._stopMomentum = (e) => {
			let t = this.scrollElement, n = this.targetWindow;
			if (t === null || n === null) return;
			let r = "document" in t ? t.document.scrollingElement : t;
			if (!r?.style) return;
			if (this._momentumStop) {
				this._momentumStop.done = e;
				return;
			}
			let { style: i } = r, a = this.options.horizontal ? "overflow-x" : "overflow-y", o = i.getPropertyValue(a), s = i.getPropertyPriority(a), c = () => this.options.horizontal ? r.clientHeight : r.clientWidth, l = c();
			if (i.setProperty(a, "hidden", "important"), c() !== l) {
				i.setProperty(a, o, s);
				return;
			}
			let u = {
				restore: () => i.getPropertyValue(a) !== "hidden" || i.getPropertyPriority(a) !== "important" ? !1 : (i.setProperty(a, o, s), !0),
				done: e
			};
			this._momentumStop = u, n.requestAnimationFrame(() => n.requestAnimationFrame(() => {
				this._momentumStop === u && (this._momentumStop = null, u.restore() && u.done());
			}));
		}, this._clampedBy = (e) => {
			let t = this._elementMaxScrollOffset();
			if (t === null) return null;
			let n = t + this._holdOffset;
			return e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null;
		}, this.getVirtualDistanceFromEnd = () => Math.max(this._getLayoutTotalSize() + this.options.scrollMargin - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.getMeasurements()[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) {
				let e = this.getMaxScrollOffset(), n = e - this.options.paddingEnd + this.options.scrollPaddingEnd;
				return [Math.max(Math.min(n, e), 0), t];
			}
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._startScroll({
				index: null,
				align: t
			}, this.getOffsetForAlignment(e, t), n, "absolute");
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r;
			this._startScroll({
				index: e,
				align: a
			}, i, n, "absolute");
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getOffsetForAlignment((this.getCommandWrittenOffset() ?? this.getScrollOffset()) + e, "start");
			this._startScroll({
				index: null,
				align: "start"
			}, n, t, "relative");
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this._startScroll({
				index: this.options.count - 1,
				align: "end",
				toEnd: !0
			}, Math.max(this.getMaxScrollOffset(), 0), e, "absolute") : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.cancelScroll = () => {
			this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null;
		}, this.getTotalSize = () => {
			let e = Math.max(this._getLayoutTotalSize() - this._holdOffset, 0);
			return this._drawnListEnd = e + this.options.scrollMargin, e;
		}, this._getLayoutTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.scrollMargin + this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n } = {}) => {
			let r = {
				target: e + (t ?? 0),
				smooth: n === "smooth"
			};
			return this.pendingWrite = r, this.options.scrollToFn(e - this._holdOffset, {
				behavior: n,
				adjustments: t
			}, this), r;
		}, this.getCommandWrittenOffset = () => this.scrollState !== null && this.pendingWrite !== null && !this.pendingWrite.smooth ? this.pendingWrite.target : null, this._awaitingCommandReadBack = () => {
			let e = this.getCommandWrittenOffset();
			return !(U() && this._iosGesture.dragging()) && e !== null && !F(e, this.getScrollOffset());
		}, this._followOffsetTarget = (e) => {
			this.scrollState !== null && this.scrollState.index == null && (this.scrollState.lastTargetOffset += e);
		}, this._landedBeforeAnchor = (e, t) => e.phase !== "queued" && (e.stableFrames > 0 || F(this.getScrollOffset() - t, e.lastTargetOffset)), this._followAnchor = (e) => {
			this._followOffsetTarget(e);
			let t = this.scrollState;
			t?.index != null && !t.toEnd && this._landedBeforeAnchor(t, e) && (this.scrollState = null);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	get scrollAdjustments() {
		return 0;
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (this._followOffsetTarget(e), this._canWriteScroll()) {
			let n = this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(n + e);
			let r = this._scrollToOffset(n, {
				adjustments: e,
				behavior: t
			});
			return this.scrollOffset !== null && (this.pendingWrite === r && (this.scrollOffset += e), this.scrollOffset < 0 && (this.scrollOffset = 0)), !0;
		}
		return this._holdOffset += e, this.scrollOffset !== null && (this.scrollOffset += e), !0;
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	getScrollStateTarget(e) {
		let t = e.toEnd ? [Math.max(this.getMaxScrollOffset(), 0)] : e.index == null ? void 0 : this.getOffsetForIndex(e.index, e.align);
		return t ? t[0] : e.lastTargetOffset;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		if (this.scrollState.phase === "queued") {
			this.scheduleScrollReconcile();
			return;
		}
		this.getMeasurements();
		let e = this.getScrollStateTarget(this.scrollState), t = this.scrollState.index == null ? 1 : this.options.useAnimationFrameWithResizeObserver ? 3 : 2, n = e !== this.scrollState.lastTargetOffset;
		if (!n && F(e, this.getScrollOffset())) {
			if (this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothLanded" : this.scrollState.phase === "smoothFinishing" && (this.scrollState.phase = "instant"), this.scrollState.stableFrames++, this.scrollState.stableFrames >= t) {
				this.getScrollOffset() !== e && this._scrollToOffset(e, { behavior: "auto" }), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let t = this.getSize() || 600, n = Math.abs(e - this.getScrollOffset()), r = X(this.scrollState) && n > t;
			this.scrollState.lastTargetOffset = e, r ? this.scrollState.phase = "smooth" : this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothFinishing" : this.scrollState.phase === "smoothLanded" && (this.scrollState.phase = "instant"), this._scrollToOffset(e, { behavior: r ? "smooth" : "auto" });
		}
		this.scheduleScrollReconcile();
	}
	_startScroll(e, t, n, r) {
		this._wheelTimer !== null && this.targetWindow && (this.targetWindow.clearTimeout(this._wheelTimer), this._wheelTimer = null, this.scrollState = null, this._flushHoldIfReady(!0)), this.pendingScrollAnchor = null, this._clampedAdjustment = null;
		let i = this._iosGesture.tail();
		if (r === "absolute" && i !== null) {
			if (i === "fling" && ce()) {
				this._stopMomentum(() => {
					this.scrollState?.phase !== "queued" || this._iosGesture.tail() !== "fling" || this._reportedOverscroll || (this._iosGesture.end(), this._flushHoldIfReady(!0), this._writeAwaitingCommand());
				}), this.scrollState = {
					...e,
					startedAt: this.now(),
					lastTargetOffset: t,
					stableFrames: 0,
					phase: "queued",
					behavior: n,
					samples: []
				}, this.scheduleScrollReconcile();
				return;
			}
			this._iosGesture.end();
		}
		t < this._holdOffset && this._canWriteScroll() && (this.scrollState = null, this._flushHoldIfReady(!0), this._clampedAdjustment = null, t = Math.min(t, Math.max(this.getMaxScrollOffset(), 0))), this.scrollState = {
			...e,
			startedAt: this.now(),
			lastTargetOffset: t,
			stableFrames: 0,
			behavior: n,
			phase: ye(n, e.index != null && F(t, this.getScrollOffset()))
		}, this._scrollToOffset(t, { behavior: n }), this.scheduleScrollReconcile();
	}
}, Se = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function Ce(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function we(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = Ce(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = Se(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// node_modules/@tanstack/react-virtual/dist/esm/index.js
var Te = typeof document < "u" ? O.useLayoutEffect : O.useEffect;
function Ee({ useFlushSync: e = !0, directDomUpdates: t = !1, directDomUpdatesMode: n = "transform", ...r }) {
	let [, i] = O.useReducer((e) => e + 1, 0), a = O.useRef(i).current, o = O.useRef({
		enabled: t,
		mode: n,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	o.current.enabled = t, o.current.mode = n;
	let s = O.useRef(!1), c = (e) => {
		let t = o.current;
		if (!t.enabled || !t.container) return;
		let n = e.getTotalSize();
		if (n !== t.lastSize) {
			t.lastSize = n;
			let r = e.options.horizontal ? "width" : "height";
			t.container.style[r] = `${n}px`;
		}
	}, l = (e, t, n) => {
		let r = o.current, i = !!e.options.horizontal, a = t.start - e.options.scrollMargin;
		r.lastPositions.get(n) !== a && (r.lastPositions.set(n, a), r.mode === "transform" ? n.style.transform = i ? `translate3d(${a}px, 0, 0)` : `translate3d(0, ${a}px, 0)` : n.style[i ? "left" : "top"] = `${a}px`);
	}, u = (e) => {
		let t = o.current;
		if (t.enabled && t.container) {
			c(e);
			for (let t of e.getVirtualItems()) {
				let n = e.elementsCache.get(t.key);
				n && l(e, t, n);
			}
		}
	}, d = {
		...r,
		onChange: (t, n) => {
			var i;
			let c = o.current, l = !0;
			if (c.enabled) {
				u(t);
				let e = t.range, n = c.prevRange;
				l = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e?.startIndex || n.endIndex !== e?.endIndex, l && (c.prevRange = e ? {
					startIndex: e.startIndex,
					endIndex: e.endIndex,
					isScrolling: t.isScrolling
				} : null);
			}
			l && (e && n && !s.current ? (0, k.flushSync)(a) : a()), (i = r.onChange) == null || i.call(r, t, n);
		}
	}, [f] = O.useState(() => {
		let e = new xe(d), t = e.measureElement;
		return e.measureElement = (n) => {
			s.current = !0;
			try {
				t(n);
			} finally {
				s.current = !1;
			}
			let r = o.current;
			if (n !== null && r.enabled && r.container) {
				let t = e.measurementsCache[e.indexFromElement(n)];
				t && l(e, t, n);
			}
		}, Object.assign(e, { containerRef: (t) => {
			let n = o.current;
			n.container = t, n.lastSize = null, t !== null && u(e);
		} });
	});
	return f.setOptions(d), Te(() => f._didMount(), []), Te(() => (c(f), f._willUpdate())), Te(() => {
		u(f);
	}), f;
}
function De(e) {
	return Ee({
		observeElementRect: fe,
		observeElementOffset: ge,
		scrollToFn: ve,
		...e
	});
}
// node_modules/@heroicons/react/24/outline/esm/MagnifyingGlassIcon.js
function Oe({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ O.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ O.createElement("title", { id: t }, e) : null, /*#__PURE__*/ O.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
	}));
}
var ke = /*#__PURE__*/ O.forwardRef(Oe), Z = /* @__PURE__ */ e(i(), 1), Q = {
	phantom: { mobile: {
		native: "phantom://",
		universal: "https://phantom.app/ul/"
	} },
	solflare: { mobile: {
		native: void 0,
		universal: "https://solflare.com/ul/v1/"
	} },
	metamask: { image_url: {
		sm: v,
		md: v
	} },
	"okx-wallet": { mobile: {
		native: "okex://main",
		universal: "okex://main"
	} },
	"okx-wallet-1": { mobile: {
		native: "okxwallet://main",
		universal: "okxwallet://main"
	} }
}, $ = class e {
	static normalize(e) {
		return e.replace(/[-_]wallet$/, "").replace(/[-_]extension$/, "").toLowerCase();
	}
	isEth(e) {
		return e.chains.some(((e) => e.includes("eip155:")));
	}
	isSol(e) {
		return e.chains.some(((e) => e.includes("solana:")));
	}
	inAllowList(t, n) {
		if (!this.normalizedAllowList || this.normalizedAllowList.length === 0 || n === "listing" && this.includeWalletConnect) return !0;
		let r = e.normalize(t);
		return this.normalizedAllowList.some(((t) => r === e.normalize(t)));
	}
	inDenyList(t, n) {
		return n === "listing" && t === "rabby" || e.normalize(t) === "agw";
	}
	chainMatches(e) {
		return this.chainFilter === "ethereum-only" ? e === "ethereum" : this.chainFilter !== "solana-only" || e === "solana";
	}
	getAllowListKey(t, n, r, i) {
		let a = e.normalize(t);
		for (let t of this.normalizedAllowList || []) if (a === e.normalize(t)) return t;
		if (n === "connector") {
			if ((r === "injected" || r === "solana_adapter") && i === "ethereum" && this.detectedEth) return "detected_ethereum_wallets";
			if ((r === "injected" || r === "solana_adapter") && i === "solana" && this.detectedSol) return "detected_solana_wallets";
		}
		if (n === "listing" && this.includeWalletConnect) return "wallet_connect";
	}
	connectorOk(e) {
		return !!(e.connectorType !== "null" && e.walletBranding.id !== "walletconnect_solana" && this.chainMatches(e.chainType) && (this.inAllowList(e.walletClientType, "connector") || (e.connectorType === "injected" || e.connectorType === "solana_adapter") && (e.chainType === "ethereum" && this.detectedEth || e.chainType === "solana" && this.detectedSol)));
	}
	listingOk(e) {
		if (e.slug.includes("coinbase")) return !1;
		if (this.chainFilter === "ethereum-only") {
			if (!this.isEth(e)) return !1;
		} else if (this.chainFilter === "solana-only" && !this.isSol(e)) return !1;
		return !(!this.inAllowList(e.slug, "listing") || this.inDenyList(e.slug, "listing"));
	}
	getWallets(t, n) {
		let r = /* @__PURE__ */ new Map(), i = (e) => {
			let t = r.get(e.id);
			if (t) {
				t.chainType !== e.chainType && (t.chainType = "multi");
				let n = new Set(t.chains);
				e.chains.forEach(((e) => n.add(e))), t.chains = Array.from(n), !t.icon && e.icon && (t.icon = e.icon), !t.url && e.url && (t.url = e.url), !t.listing && e.listing && (t.listing = e.listing), !t.allowListKey && e.allowListKey && (t.allowListKey = e.allowListKey);
			} else r.set(e.id, e);
		};
		t.filter(((e) => this.connectorOk(e))).forEach(((t) => {
			let n = e.normalize(t.walletClientType);
			i({
				id: n,
				label: t.walletBranding?.name ?? n,
				source: "connector",
				connector: t,
				chainType: t.chainType,
				icon: t.walletBranding?.icon,
				url: void 0,
				chains: [t.chainType === "ethereum" ? "eip155" : "solana"],
				allowListKey: this.getAllowListKey(t.walletClientType, "connector", t.connectorType, t.chainType)
			});
		}));
		let a = t.find(((e) => e.connectorType === "wallet_connect_v2")), o = t.find(((e) => e.walletBranding.id === "walletconnect_solana"));
		n.filter(((e) => this.listingOk(e))).forEach(((n) => {
			let r = [...n.chains].filter(((e) => e.includes("eip155:") || e.includes("solana:")));
			if (t.some(((t) => e.normalize(t.walletClientType) === e.normalize(n.slug) && t.chainType === "ethereum" && t.connectorType !== "null")) || a || n.mobile.native || n.mobile.universal || g[n.slug]?.chainTypes.includes("ethereum") || (r = r.filter(((e) => !e.includes("eip155:")))), t.some(((t) => e.normalize(t.walletClientType) === e.normalize(n.slug) && t.chainType === "solana" && t.connectorType !== "null")) || o || n.mobile.native || n.mobile.universal || g[n.slug]?.chainTypes.includes("solana") || (r = r.filter(((e) => !e.includes("solana:")))), !r.length) return;
			let s = e.normalize(n.slug), c = Q[n.slug]?.image_url?.sm || n.image_url?.sm;
			r.some(((e) => e.includes("eip155:"))) && i({
				id: s,
				label: n.name || s,
				source: "listing",
				listing: n,
				chainType: "ethereum",
				icon: c,
				url: n.homepage,
				chains: r,
				allowListKey: this.getAllowListKey(n.slug, "listing")
			}), r.some(((e) => e.includes("solana:"))) && i({
				id: s,
				label: n.name || s,
				source: "listing",
				listing: n,
				chainType: "solana",
				icon: c,
				url: n.homepage,
				chains: r,
				allowListKey: this.getAllowListKey(n.slug, "listing")
			});
		})), this.includeWalletConnectQr && a && i({
			id: "wallet_connect_qr",
			label: "WalletConnect",
			source: "connector",
			connector: a,
			chainType: "ethereum",
			icon: "data:image/png;base64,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",
			url: void 0,
			chains: ["eip155"],
			allowListKey: "wallet_connect_qr"
		}), this.includeWalletConnectQrSolana && o && i({
			id: "wallet_connect_qr_solana",
			label: "WalletConnect",
			source: "connector",
			connector: o,
			chainType: "solana",
			icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAHdElNRQfoDAIVODUC+w+GAAAGsUlEQVRYw6WXbYwWVxXHf+fOLAtCXYS2QJdIaClipGCTknXXNqBQMVHbfmhItH4Aral+IAEaG03UxJgYKQJGTUxtDWjaxDSNtcZqIGDwpRuW1oYiVqpdpZSlpC3qysu+PHPP3w/3mXnmeXZbPzjJZO7cefn/z/mfe865xlscq3dGDIguGiHLaMQVLja4s87FShcLo5jtApdddnHexUmHIy475JmdUkPRAQMu7gzT4ljnxJpdk0QPmMFkyAKN2OfOFpc2uuh1J3MZDrjAvXmVEQUuoosRxw642FcEG7IoDxiFxNiu8NYE+vcUYIFYRKKs113bXWx2Z34CoQZsVHOiCZ7mopdzdsFhv8NexEgRDHMxUSNREbh1bwNZwBsFblmfu/a4a6AEENYO5i3AOoEWeEUCF4MOOxBDMQAOk99OJALA2u80sBCwWGBZWG/yRwMaCAbBIAsQTJT3gea1OWfNeaPzvjoHEI85rA8ObtB1v7cIdJkIHgkh9AXpocy0LJjIKvB2wPpZB0v3wkrw5jdNEjeYeMhFX3BAyfn2ke9NUrgB9LrrcZcGJFCld4fWNddXbvbWfWzGR6xJFZsBGh0cBh3bBIxIEGTQ3W0h4NuDaSAzyAxCmGq11Vzf5uaa1aG8p+WFtrEYQGwvjICJkAEqvC+YNmcmMlMNvEaCdrcbyUvQAWDTjVuESHObM6cPGWHmzDwLaEtmzG9Z3qF1zUpXmuuZBb1z4bqeNC6f0WE1NtUTwHzEloiy3BvFisy0sYoLlQtT6XW15md2Qf9SY+2Ngfdca/TMSm/9ewz+/Boc/It45h/i4kSTsKw90SQJsPTvjSZbkWemDW7qTRZ0JEYJWSKxZJ7xmf6M224MzMzbX1s8F1YugjtvMg6eErt/4/z1jUrz1rXUKxnZC2zIg2mdBTK1mFUOKC1fOt/48kdzVixIz86Nij+eEacvpJWyZJ5xy7th8VzjjpuMJfMCW58QL73ekXPVlhsyE+vyzFiplJyauEIyrGIquruMq7qTxk+dcB495rzyTzFepCUWLIFv/kBg081Gd55WUk1IDGFTS89K++TDYxddzKnWcbluHd450xgdh7EGrOo1rr868PMTzqWJRGZ2d8oB/xpL33Xnxl2rjeNn4blXRXduzJ4B5y+28kWscAwXl+yeR654FFZPHoUb710YuPeDOUdPO48di1xptKpeEeHqOcYXNwQKGd88EDk3mqxtxPSfGRlsXRtYt8z4ytPOH/7eqpg1Aso7fYKgK4NPrMpYvsC4/poMA34yVJIQC3sCD9yecdsNyaV5yPj6ryJnR1PAvSNP4J+/1cgDfLbfePaMGGtM7Qdyl12WmKOmXgKKAp54vmBRTxfLrjE+tSYjBPjRM5FrrzIeuD2jf2lLzw8vN4JlfPVp581LsO1DgXv7jSzAiXPw/d+JiYLpjsu26Yfjf5O0rF5WoxsNT9G/bX0XKxakmPjlSee6HlizJJXSX7/oRDc+vjKR+f2wODcKd78/gR8/C9uedF44myJxmhh4OY/ipMQyqaWxmjn95TfEroMFOzbkvG+RceeqViPx1Aln1yEnOow1AnffHCpJAJ5/Vex4UvzptZRdY/O/1dJIS/NkcNmR6MTYah6qzseA4TfFtw4UvHBW1bc/O+7sPhwZHYf/jMODh5yfPudVbXj2TAJ/8XxrOZagNamj4Ei2/GNfuyRxh8t6BG2l15up+MIVODEiFr8rcPS0+O6RBF6mrrEGHHtFzOo2Lo7Dl37hvPQ6mNV6R9JYKgnYWcE37K5HlE2OT/5A0udaPUBHH+BQOMzuNsYLuDyZflTW+fTcmJFDHhJhaZqewMuewXDxcDR9IYyPN6Jj+6K4MF2vV8qBtZJScqVRNi6lpGONVJis5mpKi1WbgwsY+zIsBpcR8mzIZfuTRVZrtdu9odrptR/Xx5XONXJqBmCN0P6YMUQq9WJiwt0Je102WHdbpxSqydMObBWYdwDWLVcqcIMYe3NPjg0Ht84od0Ajju1w2XCr9e6QoqM9V23ZtnmI6cfAMMb9AY0YEHdb6oobEh4y3H3Ize6LsmGvN5IdUnhttdQ9UVrfLk/ljWEZ9wXsqAdQk1EA+O22GcgdZTke/bAs3OPY4HSdcB20HhvVtTMu0jmI8ekAhz2IICj2hKpNqI60NcuIRUHEej1quzubXa2tmZhenrfZmv3YYQ9ipDAIgvHptmblccuDjdRcmjFpWbDi/9ycZjZkRbk5jYztai/AUwiUx+qdEQB/m+25i9lxyvbcjrg45Lmd0uT/3p7/Fw6ODf+WO019AAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI0LTEyLTAyVDIxOjU2OjQ4KzAwOjAwMVpslgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNC0xMi0wMlQyMTo1Njo0OCswMDowMEAH1CoAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjQtMTItMDJUMjE6NTY6NTMrMDA6MDDZv6GRAAAAAElFTkSuQmCC",
			url: void 0,
			chains: ["solana"],
			allowListKey: "wallet_connect_qr_solana"
		});
		let s = Array.from(r.values());
		s.forEach(((e) => {
			let t = Q[e.listing?.slug || e.id];
			t?.image_url?.sm && (e.icon = t.image_url.sm);
		}));
		let c = /* @__PURE__ */ new Map();
		return this.normalizedAllowList?.forEach(((t, n) => {
			c.set(e.normalize(t), n);
		})), {
			wallets: s.slice().sort(((t, n) => {
				if (t.allowListKey && n.allowListKey) {
					let r = this.normalizedAllowList?.findIndex(((n) => e.normalize(n) === e.normalize(t.allowListKey))) ?? -1, i = this.normalizedAllowList?.findIndex(((t) => e.normalize(t) === e.normalize(n.allowListKey))) ?? -1;
					if (r !== i && r >= 0 && i >= 0) return r - i;
				}
				if (t.allowListKey && !n.allowListKey) return -1;
				if (!t.allowListKey && n.allowListKey) return 1;
				let r = e.normalize(t.id), i = e.normalize(n.id);
				r === "binance-defi" ? r = "binance" : r === "universalprofiles" ? r = "universal_profile" : r === "cryptocom-defi" ? r = "cryptocom" : r === "bitkeep" && (r = "bitget_wallet"), i === "binance-defi" ? i = "binance" : i === "universalprofiles" ? i = "universal_profile" : i === "cryptocom-defi" ? i = "cryptocom" : i === "bitkeep" && (i = "bitget_wallet");
				let a = c.has(r), o = c.has(i);
				return a && o ? c.get(r) - c.get(i) : a ? -1 : o ? 1 : t.source === "connector" && n.source === "listing" ? -1 : t.source === "listing" && n.source === "connector" ? 1 : t.label.toLowerCase().localeCompare(n.label.toLowerCase());
			})),
			walletCount: s.length
		};
	}
	constructor(e, t) {
		if (this.chainFilter = e, t && t.length > 0) {
			if (this.normalizedAllowList = t.map(String), this.normalizedAllowList.includes("binance")) {
				let e = this.normalizedAllowList.indexOf("binance");
				this.normalizedAllowList.splice(e + 1, 0, "binance-defi-wallet");
			}
			if (this.normalizedAllowList.includes("bitget_wallet")) {
				let e = this.normalizedAllowList.indexOf("bitget_wallet");
				this.normalizedAllowList.splice(e + 1, 0, "bitkeep");
			}
		}
		this.detectedEth = this.normalizedAllowList?.includes("detected_ethereum_wallets") ?? !1, this.detectedSol = this.normalizedAllowList?.includes("detected_solana_wallets") ?? !1, this.includeWalletConnect = this.normalizedAllowList?.includes("wallet_connect") ?? !1, this.includeWalletConnectQr = this.normalizedAllowList?.includes("wallet_connect_qr") ?? !1, this.includeWalletConnectQrSolana = this.normalizedAllowList?.includes("wallet_connect_qr_solana") ?? !1;
	}
}, Ae = (e) => /*#__PURE__*/ (0, A.jsxs)("svg", {
	viewBox: "0 0 32 32",
	xmlns: "http://www.w3.org/2000/svg",
	...e,
	children: [
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m0 0h32v32h-32z",
			fill: "#5469d4"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m15.997 5.333-.143.486v14.106l.143.143 6.548-3.87z",
			fill: "#c2ccf4"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m15.996 5.333-6.548 10.865 6.548 3.87z",
			fill: "#fff"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m15.997 21.306-.08.098v5.025l.08.236 6.552-9.227z",
			fill: "#c2ccf4"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m15.996 26.665v-5.36l-6.548-3.867z",
			fill: "#fff"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m15.995 20.07 6.548-3.87-6.548-2.976v6.847z",
			fill: "#8698e8"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m9.448 16.2 6.548 3.87v-6.846z",
			fill: "#c2ccf4"
		})
	]
}), je = (e) => /*#__PURE__*/ (0, A.jsxs)("svg", {
	viewBox: "0 0 32 32",
	xmlns: "http://www.w3.org/2000/svg",
	...e,
	children: [
		/*#__PURE__*/ (0, A.jsxs)("linearGradient", {
			id: "a",
			gradientUnits: "userSpaceOnUse",
			x1: "7.233",
			x2: "24.766",
			y1: "24.766",
			y2: "7.234",
			children: [
				/*#__PURE__*/ (0, A.jsx)("stop", {
					offset: "0",
					stopColor: "#9945ff"
				}),
				/*#__PURE__*/ (0, A.jsx)("stop", {
					offset: ".2",
					stopColor: "#7962e7"
				}),
				/*#__PURE__*/ (0, A.jsx)("stop", {
					offset: "1",
					stopColor: "#00d18c"
				})
			]
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			d: "m0 0h32v32h-32z",
			fill: "#10111a"
		}),
		/*#__PURE__*/ (0, A.jsx)("path", {
			clipRule: "evenodd",
			d: "m9.873 20.41a.645.645 0 0 1 .476-.21l14.662.012a.323.323 0 0 1 .238.54l-3.123 3.438a.643.643 0 0 1 -.475.21l-14.662-.012a.323.323 0 0 1 -.238-.54zm15.376-2.862a.322.322 0 0 1 -.238.54l-14.662.012a.642.642 0 0 1 -.476-.21l-3.122-3.44a.323.323 0 0 1 .238-.54l14.662-.012a.644.644 0 0 1 .475.21zm-15.376-9.738a.644.644 0 0 1 .476-.21l14.662.012a.322.322 0 0 1 .238.54l-3.123 3.438a.643.643 0 0 1 -.475.21l-14.662-.012a.323.323 0 0 1 -.238-.54z",
			fill: "url(#a)",
			fillRule: "evenodd"
		})
	]
});
function Me({ enabled: e = !0, walletList: t, walletChainType: n }) {
	let r = p(), { connectors: i } = m(), { listings: a, loading: o } = b(e), s = n ?? r.appearance.walletChainType, c = t ?? r.appearance?.walletList, l = (0, O.useMemo)((() => new $(s, c)), [s, c]), { wallets: u, walletCount: d } = (0, O.useMemo)((() => l.getWallets(i, a)), [
		l,
		i,
		a
	]), [f, h] = (0, O.useState)(""), g = (0, O.useMemo)((() => f ? u.filter(((e) => e.label.toLowerCase().includes(f.toLowerCase()))) : u), [f, u]), [_, v] = (0, O.useState)();
	return {
		selected: _,
		setSelected: v,
		search: f,
		setSearch: h,
		loadingListings: o,
		wallets: g,
		walletCount: d
	};
}
var Ne = (e) => !e || typeof e != "string" && e.connectorType === "null", Pe = ({ index: e, style: t, data: n, recent: r }) => {
	let i = n.wallets[e], { walletChainType: a, handleWalletClick: o } = n, { t: s } = h(), c = {
		...t,
		boxSizing: "border-box"
	};
	return i ? /*#__PURE__*/ (0, A.jsxs)(Re, {
		style: c,
		onClick: () => o(i),
		children: [
			i.icon && (i.connector && !Ne(i.connector) ? /*#__PURE__*/ (0, A.jsx)(E, { children: typeof i.icon == "string" ? /*#__PURE__*/ (0, A.jsx)(T, { src: i.icon }) : /*#__PURE__*/ (0, A.jsx)(i.icon, { style: {
				width: "32px",
				height: "32px"
			} }) }) : typeof i.icon == "string" ? /*#__PURE__*/ (0, A.jsx)(T, { src: i.icon }) : /*#__PURE__*/ (0, A.jsx)(i.icon, { style: {
				width: "32px",
				height: "32px"
			} })),
			/*#__PURE__*/ (0, A.jsx)(Ve, { children: i.label }),
			r ? /*#__PURE__*/ (0, A.jsxs)(A.Fragment, { children: [/*#__PURE__*/ (0, A.jsx)(w, { children: s("connectWallet.lastUsed") }), /*#__PURE__*/ (0, A.jsx)(ze, { children: /*#__PURE__*/ (0, A.jsxs)(A.Fragment, { children: [a === "ethereum-only" && /*#__PURE__*/ (0, A.jsx)(Ae, {}), a === "solana-only" && /*#__PURE__*/ (0, A.jsx)(je, {})] }) })] }) : /*#__PURE__*/ (0, A.jsx)(ze, { children: a !== "ethereum-only" && a !== "solana-only" && /*#__PURE__*/ (0, A.jsxs)(A.Fragment, { children: [i.chains?.some(((e) => e.startsWith("eip155"))) && /*#__PURE__*/ (0, A.jsx)(Ae, {}), i.chains?.some(((e) => e.startsWith("solana"))) && /*#__PURE__*/ (0, A.jsx)(je, {})] }) })
		]
	}) : null;
}, Fe = ({ className: e, customDescription: t, connectOnly: n, preSelectedWalletId: r, hideHeader: i, ...a }) => {
	let c = p(), { t: v } = h(), { connectors: b } = m(), w = a.walletChainType || c.appearance.walletChainType, E = a.walletList || c.appearance?.walletList, { onBack: k, onClose: j, app: M } = a, { selected: N, setSelected: P, qrUrl: F, setQrUrl: I, connecting: L, uiState: R, errorCode: oe, wallets: z, walletCount: B, handleConnect: V, handleBack: H, showSearchBar: U, isInitialConnectView: W, title: se, search: ce, setSearch: G } = function({ onConnect: e, onBack: t, onClose: n, onConnectError: r, walletList: i, walletChainType: a, app: o }) {
		let s = p(), { connectors: c } = m(), { t: l } = h(), { wallets: u, walletCount: d, search: g, setSearch: _, selected: v, setSelected: b } = Me({
			enabled: te(i ?? []),
			walletList: i,
			walletChainType: a
		}), [x, S] = (0, O.useState)(), [re, C] = (0, O.useState)(), [w, T] = (0, O.useState)(), [E, D] = (0, O.useState)(), k = !v && !w && !E, A = k && (d > 6 || g.length > 0), j = c.find(((e) => e.connectorType === "wallet_connect_v2")), M = (0, O.useCallback)((async (t, n) => {
			if (!t) return;
			let i = n?.name ?? "Wallet";
			if (E?.connector !== t || x !== "loading") {
				if (S("loading"), typeof t == "string") return y.debug("Connecting wallet via deeplink", {
					wallet: i,
					url: t.length > 80 ? `${t.slice(0, 80)}...` : t
				}), D({
					connector: t,
					name: i,
					icon: n?.icon,
					id: n?.id,
					url: n?.url
				}), void window.open(t, "_blank");
				y.debug("Connecting wallet via connector", {
					wallet: i,
					connectorType: t.connectorType
				}), D({
					connector: t,
					name: n?.name ?? t.walletBranding.name ?? "Wallet",
					icon: n?.icon ?? t.walletBranding.icon,
					id: n?.id,
					url: n?.url
				});
				try {
					let n = await t.connect({ showPrompt: !0 });
					if (!n) return y.warn("Wallet connection returned null", {
						wallet: i,
						connectorType: t.connectorType
					}), S("error"), C(void 0), void r?.(new ne("Unable to connect wallet"));
					y.debug("Wallet connection successful", {
						wallet: i,
						connectorType: t.connectorType
					}), ee(n) && await ae(n, s), S("success"), C(void 0), ie({
						address: n.address,
						client: n.walletClientType,
						appId: s.id
					}), setTimeout((() => {
						e({
							connector: t,
							wallet: n
						});
					}), f);
				} catch (e) {
					if (e?.message?.includes("already pending for origin") || e?.message?.includes("wallet_requestPermissions")) return void y.debug("Connection request already pending, maintaining loading state", { wallet: i });
					let n = e instanceof Error ? e.message : String(e?.message || "Unknown error");
					y.error("Wallet connection failed", e, {
						wallet: i,
						connectorType: t.connectorType,
						errorCode: e?.privyErrorCode
					}), S("error"), C(e?.privyErrorCode), r?.(e instanceof Error ? e : new ne(n || "Unable to connect wallet"));
				}
			} else y.debug("Duplicate connection attempt prevented", { wallet: i });
		}), [
			s.id,
			e,
			E,
			x
		]), N = (0, O.useCallback)((() => w ? (S(void 0), C(void 0), D(void 0), void T(void 0)) : E ? (S(void 0), C(void 0), void D(void 0)) : v ? (S(void 0), C(void 0), D(void 0), void b(void 0)) : x === "error" || x === "loading" ? (S(void 0), C(void 0), void D(void 0)) : void t?.()), [
			w,
			E,
			v,
			x,
			t
		]);
		return {
			selected: v,
			setSelected: b,
			qrUrl: w,
			setQrUrl: T,
			connecting: E,
			uiState: x,
			errorCode: re,
			search: g,
			setSearch: _,
			wallets: u,
			walletCount: d,
			wc: j,
			isInitialConnectView: k,
			showSearchBar: A,
			title: (0, O.useMemo)((() => E?.connector === j && w && Z.isMobile && E?.name ? l("connectWallet.goToWallet", { walletName: E.name }) : E?.connector === j && w && E?.name ? l("connectWallet.scanToConnect", { walletName: E.name }) : w && E?.name ? l(Z.isMobile ? "connectWallet.goToWallet" : "connectWallet.scanToConnect", { walletName: E.name }) : typeof E?.connector == "string" ? l("connectWallet.openOrInstall", { walletName: E.name }) : v && !E ? l("connectWallet.selectNetwork") : E ? null : l("connectWallet.selectYourWallet")), [
				E,
				w,
				v,
				j,
				l
			]),
			handleConnect: M,
			handleBack: N,
			onClose: n,
			onConnect: e,
			app: o
		};
	}({
		...a,
		walletList: E,
		walletChainType: w
	}), K = b.find(((e) => e.connectorType === "wallet_connect_v2")), q = b.find(((e) => e.walletBranding.id === "walletconnect_solana")), le = (0, O.useRef)(null), J = De({
		count: z.length,
		getScrollElement: () => le.current,
		estimateSize: () => 56,
		overscan: 6,
		gap: 5
	}), Y = (0, O.useCallback)((async (e) => {
		let t = w !== "solana-only" && e.chains?.some(((e) => e.startsWith("eip155"))), r = w !== "ethereum-only" && e.chains?.some(((e) => e.startsWith("solana"))), i = (() => {
			let t = e.id;
			return g[t] || g[`${t}_wallet`];
		})(), a = (t) => {
			let n = $.normalize(e.id);
			return b.find(((e) => $.normalize(e.walletClientType) === n && e.chainType === t && e.connectorType !== "wallet_connect_v2" && e.connectorType !== "null"));
		}, o = t ? a("ethereum") : void 0, s = r ? a("solana") : void 0;
		if (i && _({
			isMobile: Z.isMobile,
			walletConfig: i
		}) && !o && !s) return y.debug("Using install flow for wallets that do not support WalletConnect.", { wallet: e.id }), void await V(i.installLink, {
			name: e.label,
			icon: e.icon,
			id: e.id,
			url: e.url
		});
		let c = async () => {
			if (!K || !e.listing) return !1;
			let t = Q[e.listing.slug] ? {
				...e.listing,
				...Q[e.listing.slug]
			} : e.listing;
			return K.setWalletEntry(t, I), await K.resetConnection(e.id), await V(K, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}), !0;
		}, l = async () => !!q && !!e.listing && (await q.disconnect(), q.wallet.setWalletEntry(e.listing, I), await new Promise(((e) => setTimeout(e, 100))), await V(q, {
			name: e.label,
			icon: e.icon,
			id: e.id,
			url: e.url
		}), !0), u = async (t) => {
			let r = ((e) => {
				if (i) return i.getMobileRedirect({
					isSolana: e,
					connectOnly: !!n,
					useUniversalLink: !1
				});
			})(t);
			return !!r && (await V(r, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}), !0);
		};
		if (t && r) P(e);
		else {
			if (t && !r) {
				if (o && !Ne(o)) return y.debug("Attempting injected EVM connection", {
					wallet: e.id,
					connectorType: o.connectorType
				}), void await V(o, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				if (Z.isMobile && i) {
					if (await u(!1) || await c()) return;
				} else if (await c() || await u(!1)) return;
			}
			if (r && !t) {
				if (s && !Ne(s)) return y.debug("Attempting injected Solana connection", {
					wallet: e.id,
					connectorType: s.connectorType
				}), void await V(s, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				if (Z.isMobile) {
					if (await u(!0) || await l()) return;
				} else if (await l() || await u(!0)) return;
			}
			if (!Ne(e.connector)) {
				if (y.debug("Using fallback direct connector", {
					wallet: e.id,
					connectorType: e.connector?.connectorType
				}), K && e.connector?.connectorType === "wallet_connect_v2") {
					if (await K.resetConnection(e.id), e.id !== "wallet_connect_qr" && e.listing) {
						let t = Q[e.listing.slug] ? {
							...e.listing,
							...Q[e.listing.slug]
						} : e.listing;
						K.setWalletEntry(t, I);
					} else K.setWalletEntry({
						id: "wallet_connect_qr",
						name: "WalletConnect",
						rdns: "",
						slug: "wallet-connect",
						homepage: "",
						chains: ["eip155"],
						mobile: {
							native: "",
							universal: void 0
						}
					}, I);
				}
				q && e.connector?.walletBranding.id === "walletconnect_solana" && (await q.disconnect(), e.id !== "wallet_connect_qr_solana" && e.listing ? q.wallet.setWalletEntry(e.listing, I) : q.wallet.setWalletEntry({
					id: "wallet_connect_solana_qr",
					name: "WalletConnect",
					rdns: "",
					slug: "wallet-connect-solana",
					homepage: "",
					chains: ["solana"],
					mobile: {
						native: "",
						universal: void 0
					}
				}, I), await new Promise(((e) => setTimeout(e, 100)))), await V(e.connector, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				return;
			}
			e.url ? await V(e.url, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}) : y.warn("No available connection method for wallet", { wallet: e.id });
		}
	}), [
		K,
		q,
		V,
		P,
		I,
		w,
		n,
		b
	]);
	return (0, O.useEffect)((() => {
		if (!r) return;
		let e = z.find((({ id: e }) => e === r));
		e && Y(e).catch(console.error);
	}), [r]), /*#__PURE__*/ (0, A.jsxs)(D, {
		className: e,
		children: [
			/*#__PURE__*/ (0, A.jsx)(D.Header, {
				icon: i && W ? void 0 : L && !F || F && Z.isMobile && L?.icon ? L.icon : L ? void 0 : S,
				iconVariant: L && !F || F && Z.isMobile ? "loading" : void 0,
				iconLoadingStatus: L && !F || F && Z.isMobile ? {
					success: R === "success",
					fail: R === "error"
				} : void 0,
				title: i && W ? void 0 : L && !F ? v("connectWallet.waitingForWallet", { walletName: L.name }) : F && Z.isMobile ? v("connectWallet.waitingForWallet", { walletName: L?.name ?? "connection" }) : se,
				subtitle: i && W ? void 0 : L && !F && typeof L.connector == "string" ? v("connectWallet.installAndConnect", { walletName: L.name }) : L && !F && typeof L.connector != "string" ? R === "error" ? oe === x.NO_SOLANA_ACCOUNTS ? `The connected wallet has no Solana accounts. Please add a Solana account in ${L.name} and try again.` : v("connectWallet.tryConnectingAgain") : v(L.connector.connectorType === "coinbase_wallet" ? "coinbaseWallet.connectingSubtitle" : "connectionStatus.connectOneWallet") : W ? t ?? (M ? v("connectWallet.connectToAccount", { appName: M.name }) : null) : null,
				showBack: !!k || !W,
				showClose: !0,
				onBack: k || H,
				onClose: j
			}),
			/*#__PURE__*/ (0, A.jsxs)(D.Body, {
				ref: le,
				$colorScheme: c.appearance.palette.colorScheme,
				style: { marginBottom: F ? "0.5rem" : void 0 },
				children: [
					U && /*#__PURE__*/ (0, A.jsx)(Ie, { children: /*#__PURE__*/ (0, A.jsxs)(d, {
						style: { background: "transparent" },
						children: [/*#__PURE__*/ (0, A.jsx)(re, { children: /*#__PURE__*/ (0, A.jsx)(ke, {}) }), /*#__PURE__*/ (0, A.jsx)("input", {
							className: "login-method-button",
							type: "text",
							placeholder: v("connectWallet.searchPlaceholder", { count: String(B) }),
							onChange: (e) => G(e.target.value),
							value: ce
						})]
					}) }),
					F && Z.isMobile && R === "loading" && /*#__PURE__*/ (0, A.jsxs)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: "1rem"
						},
						children: [/*#__PURE__*/ (0, A.jsx)(s, {
							variant: "primary",
							onClick: () => window.open(F.universal ?? F.native, "_blank"),
							style: { width: "100%" },
							children: v("connectWallet.openInApp")
						}), /*#__PURE__*/ (0, A.jsx)(He, {
							value: F.universal ?? F.native,
							iconOnly: !0,
							children: "Copy link"
						})]
					}),
					F && !Z.isMobile && R === "loading" && /*#__PURE__*/ (0, A.jsx)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: "1rem"
						},
						children: /*#__PURE__*/ (0, A.jsx)(He, {
							value: F.universal ?? F.native,
							iconOnly: !0,
							children: v("connectWallet.copyLink")
						})
					}),
					F && !Z.isMobile && /*#__PURE__*/ (0, A.jsx)(u, {
						size: 280,
						url: F.universal ?? F.native,
						squareLogoElement: L?.icon ? typeof L.icon == "string" ? (e) => /*#__PURE__*/ (0, A.jsx)("svg", {
							...e,
							children: /*#__PURE__*/ (0, A.jsx)("image", {
								href: L.icon,
								height: e.height,
								width: e.width
							})
						}) : L.icon : C
					}),
					F && !Z.isMobile && L?.url && (L.id === "binance" || L.id === "binanceus" || L.id === "binance-defi" || L.id === "robinhood") && /*#__PURE__*/ (0, A.jsxs)(Ue, { children: [/*#__PURE__*/ (0, A.jsxs)("span", { children: [
						"Don't have ",
						L.name,
						"? "
					] }), /*#__PURE__*/ (0, A.jsx)(l, {
						href: L.url,
						target: "_blank",
						size: "sm",
						children: "Download here"
					})] }),
					/*#__PURE__*/ (0, A.jsxs)(Le, { children: [
						L && !F && typeof L.connector == "string" && /*#__PURE__*/ (0, A.jsxs)(Re, {
							onClick: () => window.open(L.connector, "_blank"),
							children: [L.icon && (typeof L.icon == "string" ? /*#__PURE__*/ (0, A.jsx)(T, { src: L.icon }) : /*#__PURE__*/ (0, A.jsx)(L.icon, {})), /*#__PURE__*/ (0, A.jsx)(Ve, { children: L.name })]
						}),
						N?.chains.some(((e) => e.startsWith("eip155"))) && !L && /*#__PURE__*/ (0, A.jsxs)(Re, {
							onClick: () => Y({
								...N,
								chains: N.chains.filter(((e) => e.startsWith("eip155")))
							}),
							children: [
								N.icon && (typeof N.icon == "string" ? /*#__PURE__*/ (0, A.jsx)(T, { src: N.icon }) : /*#__PURE__*/ (0, A.jsx)(N.icon, {})),
								/*#__PURE__*/ (0, A.jsx)(Ve, { children: N.label }),
								/*#__PURE__*/ (0, A.jsx)(ze, { children: /*#__PURE__*/ (0, A.jsx)(Ae, {}) })
							]
						}),
						N?.chains.some(((e) => e.startsWith("solana"))) && !L && /*#__PURE__*/ (0, A.jsxs)(Re, {
							onClick: () => Y({
								...N,
								chains: N.chains.filter(((e) => e.startsWith("solana")))
							}),
							children: [
								N.icon && (typeof N.icon == "string" ? /*#__PURE__*/ (0, A.jsx)(T, { src: N.icon }) : /*#__PURE__*/ (0, A.jsx)(N.icon, {})),
								/*#__PURE__*/ (0, A.jsx)(Ve, { children: N.label }),
								/*#__PURE__*/ (0, A.jsx)(ze, { children: /*#__PURE__*/ (0, A.jsx)(je, {}) })
							]
						}),
						W && /*#__PURE__*/ (0, A.jsxs)(A.Fragment, { children: [!(B > 0) && /*#__PURE__*/ (0, A.jsx)(Be, { children: v("connectWallet.noWalletsFound") }), B > 0 && !F && /*#__PURE__*/ (0, A.jsx)("div", {
							style: {
								maxHeight: 56 * Math.min(z.length, 5) + 5,
								width: "100%"
							},
							children: /*#__PURE__*/ (0, A.jsx)("div", {
								style: {
									height: `${J.getTotalSize()}px`,
									width: "100%",
									position: "relative"
								},
								children: J.getVirtualItems().map(((e) => /*#__PURE__*/ (0, A.jsx)(Pe, {
									index: e.index,
									style: {
										position: "absolute",
										top: 0,
										left: 0,
										height: `${e.size}px`,
										transform: `translateY(${e.start}px)`
									},
									data: {
										wallets: z,
										walletChainType: w,
										handleWalletClick: Y
									}
								}, e.key)))
							})
						})] })
					] })
				]
			}),
			/*#__PURE__*/ (0, A.jsxs)(D.Footer, { children: [
				L && !F && typeof L.connector != "string" && R === "error" && /*#__PURE__*/ (0, A.jsx)(D.Actions, { children: /*#__PURE__*/ (0, A.jsx)(s, {
					style: {
						width: "100%",
						alignItems: "center"
					},
					variant: "error",
					onClick: () => V(L.connector, {
						name: L.name,
						icon: L.icon,
						id: L.id,
						url: L.url
					}),
					children: v("connectWallet.retry")
				}) }),
				!!(M && M.legal.privacyPolicyUrl && M.legal.termsAndConditionsUrl) && /*#__PURE__*/ (0, A.jsx)(o, {
					app: M,
					alwaysShowImplicitConsent: !0
				}),
				/*#__PURE__*/ (0, A.jsx)(D.Watermark, {})
			] })
		]
	});
}, Ie = a.div`
  position: sticky;
  /* Offset by negative margin to account for focus outline */
  margin-top: -3px;
  padding-top: 3px;
  top: -3px;
  z-index: 1;
  background: var(--privy-color-background);
  padding-bottom: calc(var(--screen-space) / 2);
`, Le = a.div`
  display: flex;
  flex-direction: column;
  gap: ${5}px;
`, Re = a.button`
  && {
    gap: 0.5rem;
    align-items: center;
    display: flex;
    position: relative;
    text-align: left;
    font-weight: 500;
    transition: background 200ms ease-in;
    width: calc(100% - 4px);
    border-radius: var(--privy-border-radius-md);
    padding: 0.75em;
    border: 1px solid var(--privy-color-foreground-4);
    justify-content: space-between;
  }

  &:hover {
    background: var(--privy-color-background-2);
  }
`, ze = a.span`
  display: flex;
  align-items: center;
  justify-content: end;
  position: relative;

  & > svg {
    border-radius: var(--privy-border-radius-full);
    stroke-width: 2.5;
    width: 100%;
    max-height: 1rem;
    max-width: 1rem;
    flex-shrink: 0;
  }

  & > svg:not(:last-child) {
    border-radius: var(--privy-border-radius-full);
    margin-right: -0.375rem;
  }
`, Be = a.div`
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`, Ve = a.span`
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--privy-color-foreground);
  font-weight: 400;
  flex: 1;
`, He = a(c)`
  && {
    margin: 0.5rem auto 0;
  }
`, Ue = a.div`
  text-align: center;
  margin-top: 1rem;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--privy-color-foreground-3);
`;
export { Pe as i, Fe as n, Me as r, $ as t };
