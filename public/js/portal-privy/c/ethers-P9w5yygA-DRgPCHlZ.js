import { Wt as e } from "./call-CzYIhsR4.js";
import { st as t } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { c as n } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
// node_modules/@privy-io/react-auth/dist/esm/ethers-P9w5yygA.mjs
var r = new Intl.NumberFormat(void 0, {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 2
}), i = (e) => r.format(e), a = (e, t) => {
	let n = i(t * parseFloat(e));
	return n === "$0.00" ? "<$0.01" : n;
}, o = (t, n) => {
	let r = i(n * parseFloat(e(t)));
	return r === "$0.00" ? "<$0.01" : r;
}, s = (e, t, n = 6, r = !1) => `${c(e, n, r)} ${t}`, c = (t, n = 6, r = !1) => {
	let i = parseFloat(e(t)).toFixed(n).replace(/0+$/, "").replace(/\.$/, "");
	return r ? i : `${i === "0" ? "<0.001" : i}`;
}, l = (e) => e.reduce(((e, t) => e + t), 0n), u = (e, r) => {
	let { chains: i } = t(), a = `https://etherscan.io/address/${r}`, o = `${n(e, i)}/address/${r}`;
	if (!o) return a;
	try {
		new URL(o);
	} catch {
		return a;
	}
	return o;
};
export { a, s as i, l as n, o, u as r, c as t };
