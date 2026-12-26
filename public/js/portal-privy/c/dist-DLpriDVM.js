import { n as e, t } from "./dist-nI4gDZCH.js";
import { n } from "./ofetch.CWycOUEr-BxJqrJeg.js";
// node_modules/ofetch/dist/index.mjs
e();
var r = (function() {
	if (typeof globalThis < "u") return globalThis;
	if (typeof self < "u") return self;
	if (typeof window < "u") return window;
	if (t !== void 0) return t;
	throw Error("unable to locate global object");
})(), i = r.fetch ? (...e) => r.fetch(...e) : () => Promise.reject(/* @__PURE__ */ Error("[ofetch] global.fetch is not supported!")), a = r.Headers, o = r.AbortController, s = n({
	fetch: i,
	Headers: a,
	AbortController: o
});
export { s as t };
