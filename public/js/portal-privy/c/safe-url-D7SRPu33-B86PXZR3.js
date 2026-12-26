// node_modules/@privy-io/react-auth/dist/esm/safe-url-D7SRPu33.mjs
var e = /* @__PURE__ */ new Set(["https:", "mailto:"]);
function t(t) {
	if (!t) return null;
	try {
		if (e.has(new URL(t).protocol)) return t;
	} catch {}
	return null;
}
export { t };
