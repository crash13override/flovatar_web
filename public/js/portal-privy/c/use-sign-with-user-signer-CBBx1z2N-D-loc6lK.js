import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { st as n } from "./user-BZiv2Qhr-HPXqvCkM.js";
// node_modules/@privy-io/react-auth/dist/esm/use-sign-with-user-signer-CBBx1z2N.mjs
var r = /* @__PURE__ */ e(t(), 1), i = () => {
	let { walletProxy: e, initializeWalletProxy: t, client: i } = n();
	return (0, r.useMemo)((() => ({ signWithUserSigner: async ({ message: n, targetAppId: r }) => {
		let a = e ?? await t(3e4);
		if (!a) throw Error("Wallet proxy not initialized");
		let o = await i.getAccessToken();
		if (!o) throw Error("User must be authenticated");
		let { signature: s } = await a.signWithUserSigner({
			accessToken: o,
			message: n,
			targetAppId: r
		});
		return { signature: s };
	} })), [e, i]);
};
export { i as t };
