import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { K as n, Q as r, n as i, o as a, s as o } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { j as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
// node_modules/@privy-io/react-auth/dist/esm/use-wallet-mfa-DlNfbrFv.mjs
var l = /* @__PURE__ */ e(t(), 1), u = () => {
	let e = i((0, l.useContext)(o)), t = i(c());
	return (0, l.useCallback)((async (i) => {
		let o = !1, c = !1;
		for (;;) try {
			return await i();
		} catch (i) {
			let l = s.getState().user;
			if (!(l && i instanceof n)) throw i;
			if (i.code === r.MISSING_MFA_ENROLLMENT) {
				if (o) throw i;
				o = !0;
				let { user: t } = await a(e.current);
				if (!t?.mfaMethods.length) throw i;
				continue;
			}
			if (i.code === r.MFA_REQUIRED) {
				if (c || !l.mfaMethods.length) throw i;
				c = !0;
				let { client: e, walletProxy: n } = t.current, r = await e.getAccessToken();
				if (!r || !n) throw i;
				await n.verifyMfa({ accessToken: r });
				continue;
			}
			throw i;
		}
	}), []);
};
export { u as t };
