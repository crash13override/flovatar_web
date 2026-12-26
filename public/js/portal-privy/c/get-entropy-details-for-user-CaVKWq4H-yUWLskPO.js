import { i as e, n as t } from "./_esm-DvgOagL1.js";
import { Ct as n, H as r, it as i, kt as a, tt as o } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { c as s } from "./errors-DfUuyeiY-gq4Sb4MC.js";
// node_modules/@privy-io/react-auth/dist/esm/get-entropy-details-for-user-CaVKWq4H.mjs
var c;
async function l() {
	if (!c) {
		let { tempo: e, tempoModerato: t } = await import("./tempoChains-2uJ5F5se-BNgyz3kR.js");
		c = {
			tempo: e,
			tempoModerato: t
		};
	}
	return c;
}
function u() {
	return c !== void 0;
}
var d = (r, i, a, o) => {
	let l = Number(r), u = i.find(((e) => e.id === l));
	if (!u) throw new s(`Unsupported chainId ${r}`, 4901);
	let d = m(u, a, o.appId);
	if (p(l)) {
		if (!c) throw new s(`Tempo chains are not loaded for chainId ${r}; await loadTempoChains() first`, 4901);
		let i = l === n.id ? c.tempo : c.tempoModerato;
		return e({
			transport: t(d),
			chain: i
		});
	}
	return e({
		transport: t(d),
		chain: u
	});
}, f = async (...e) => (p(e[0]) && await l(), d(...e));
function p(e) {
	if (e === void 0) return !1;
	let t = Number(e);
	return Number.isFinite(t) && (t === n.id || t === a.id);
}
var m = (e, t, n) => {
	let r, i = e.id, a = Number(e.id);
	if (e.rpcUrls.privyWalletOverride && e.rpcUrls.privyWalletOverride.http[0]) r = e.rpcUrls.privyWalletOverride.http[0];
	else if (t.rpcUrls && t.rpcUrls[a]) r = t.rpcUrls[a];
	else if (e.rpcUrls.privy?.http[0]) {
		let t = new URL(e.rpcUrls.privy.http[0]);
		t.searchParams.append("privyAppId", n), r = t.toString();
	} else r = e.rpcUrls.public?.http[0] ? e.rpcUrls.public.http[0] : e.rpcUrls.default?.http[0];
	if (!r) throw new s(`No RPC url found for ${i}`);
	return r;
}, h = i((() => ({
	ethereumExternal: [],
	areExternalConnectorsReady: !1,
	ethereumEmbedded: []
}))), g = (e) => h.setState({ areExternalConnectorsReady: e }), _ = (e) => {
	if (e.chainType === "ethereum") return {
		entropyId: e.address,
		entropyIdVerifier: "ethereum-address-verifier"
	};
	if (e.chainType === "solana") return {
		entropyId: e.address,
		entropyIdVerifier: "solana-address-verifier"
	};
	throw Error("Failed to get account entropy details");
}, v = (e, t) => {
	if (t?.imported || t && r(t)) return _(t);
	let n = o(e);
	if (!n) throw Error("Failed to find primary wallet");
	return _(n);
};
export { u as a, _ as c, h as i, v as l, l as n, d as o, p as r, m as s, f as t, g as u };
