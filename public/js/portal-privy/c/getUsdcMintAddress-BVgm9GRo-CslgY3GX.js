import { s as e } from "./getFormattedUsdFromLamports-De3U9GlO-CnP_X-cG.js";
// node_modules/@privy-io/react-auth/dist/esm/getUsdcMintAddress-BVgm9GRo.mjs
function t(t) {
	let [n] = Object.entries(e[t]).find((([e, t]) => t.symbol === "USDC")) ?? [];
	return n;
}
export { t };
