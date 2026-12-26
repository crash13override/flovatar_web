import { i as e, n as t } from "./_esm-DvgOagL1.js";
import { s as n } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
// node_modules/@privy-io/react-auth/dist/esm/getErc20TokenInfo-C24pqCAe.mjs
var r = async ({ address: r, chain: a, rpcConfig: o, privyAppId: s }) => {
	try {
		let c = e({
			chain: a,
			transport: t(n(a, o, s))
		}), [l, u] = await Promise.all([c.readContract({
			abi: i,
			address: r,
			functionName: "symbol"
		}), c.readContract({
			abi: i,
			address: r,
			functionName: "decimals"
		})]);
		return {
			decimals: u,
			symbol: l
		};
	} catch (e) {
		return console.log(e), null;
	}
}, i = [{
	inputs: [],
	name: "decimals",
	outputs: [{
		internalType: "uint8",
		name: "",
		type: "uint8"
	}],
	stateMutability: "view",
	type: "function"
}, {
	inputs: [],
	name: "symbol",
	outputs: [{
		internalType: "string",
		name: "",
		type: "string"
	}],
	stateMutability: "view",
	type: "function"
}];
export { r as t };
