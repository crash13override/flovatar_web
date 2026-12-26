import { i as e, n as t } from "./_esm-DvgOagL1.js";
import { s as n } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
// node_modules/@privy-io/react-auth/dist/esm/getErc20Balance-ByUhZ_P-.mjs
var r = async ({ chain: r, address: a, appId: o, rpcConfig: s, erc20Address: c }) => ({
	balance: await e({
		chain: r,
		transport: t(n(r, s, o))
	}).readContract({
		address: c,
		abi: i,
		functionName: "balanceOf",
		args: [a]
	}).catch((() => 0n)),
	chain: r
}), i = [{
	constant: !0,
	inputs: [{
		name: "_owner",
		type: "address"
	}],
	name: "balanceOf",
	outputs: [{
		name: "balance",
		type: "uint256"
	}],
	payable: !1,
	stateMutability: "view",
	type: "function"
}];
export { r as t };
