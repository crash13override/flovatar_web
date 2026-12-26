// node_modules/@privy-io/react-auth/dist/esm/sanitize-amount-input-DE8xlD-I.mjs
var e = (e, t) => {
	let [n = "", ...r] = e.replace(/[^\d.]/g, "").split("."), i = n.replace(/^0+(?=\d)/, "");
	return r.length === 0 || t === 0 ? i : `${i || "0"}.${r.join("").slice(0, t)}`;
};
export { e as t };
