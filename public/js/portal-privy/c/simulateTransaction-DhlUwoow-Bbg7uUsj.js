import { r as e } from "./index.browser-zXkCj9Pk.js";
import { c as t } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
// node_modules/@privy-io/react-auth/dist/esm/simulateTransaction-DhlUwoow.mjs
async function n({ solanaClient: n, tx: r }) {
	let i = e().decode(await t(r)), { value: a } = await n.rpc.getFeeForMessage(i).send();
	return a ?? 0n;
}
async function r({ solanaClient: t, tx: n, replaceRecentBlockhash: i }) {
	let { value: a } = await t.rpc.simulateTransaction(e().decode(n), {
		commitment: "confirmed",
		encoding: "base64",
		sigVerify: !1,
		replaceRecentBlockhash: i
	}).send();
	if (a.err === "BlockhashNotFound" && i) throw Error("Simulation failed: Blockhash not found");
	return a.err === "BlockhashNotFound" ? await r({
		solanaClient: t,
		tx: n,
		replaceRecentBlockhash: !0
	}) : {
		logs: a.logs ?? [],
		error: a.err,
		hasError: !!a.err,
		hasFunds: a.logs?.every(((e) => !/insufficient funds/gi.test(e) && !/insufficient lamports/gi.test(e))) ?? !0
	};
}
export { n, r as t };
