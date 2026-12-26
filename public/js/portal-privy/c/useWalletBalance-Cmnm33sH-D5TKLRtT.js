import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { i as n, n as r } from "./_esm-DvgOagL1.js";
import { s as i } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { st as a } from "./user-BZiv2Qhr-HPXqvCkM.js";
// node_modules/@privy-io/react-auth/dist/esm/useWalletBalance-Cmnm33sH.mjs
var o = /* @__PURE__ */ e(t(), 1);
function s({ rpcConfig: e, appId: t, address: s, chain: c }) {
	let { chains: l } = a(), [u, d] = (0, o.useState)(0n), [f, p] = (0, o.useState)(!1), m = (0, o.useMemo)((() => {
		let a = c || l[0];
		if (a) return n({
			chain: c,
			transport: r(i(a, e, t))
		});
	}), [
		c,
		e,
		t
	]), h = (0, o.useCallback)((async () => {
		if (!s || !m) return;
		p(!0);
		let e = await m.getBalance({ address: s }).catch(console.error);
		return e ? (d(e), p(!1), e) : void 0;
	}), [
		m,
		s,
		d
	]);
	return (0, o.useEffect)((() => {
		h().catch(console.error);
	}), []), {
		balance: u,
		isLoading: f,
		reloadBalance: h
	};
}
export { s as t };
