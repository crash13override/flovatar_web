import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { i as n, s as r } from "./errors-DfUuyeiY-gq4Sb4MC.js";
// node_modules/@privy-io/react-auth/dist/esm/reservoir-DPjsPZ0T.mjs
var i = /* @__PURE__ */ e(t(), 1), a = 792703809, o = "11111111111111111111111111111111", s = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", c = "0x0000000000000000000000000000000000000000", l = ({ originCurrency: e, destinationCurrency: t, ...n }) => ({
	tradeType: "EXPECTED_OUTPUT",
	originCurrency: e ?? c,
	destinationCurrency: t ?? c,
	...n
}), u = "https://api.relay.link", d = "https://api.testnets.relay.link", f = async ({ input: e, isTestnet: t }) => {
	let n = await fetch((t ? d : u) + "/quote", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	}), r = await n.json();
	if (!(n.ok || typeof r.message == "string" && r.message.startsWith("Invalid address"))) throw console.error("Relay error:", r), Error(r.message ?? "Error fetching quote from relay");
	return r;
}, p = (e) => {
	let t = e.steps[0], n = t?.items?.[0];
	if (t && n) return {
		from: n.data.from,
		to: n.data.to,
		value: Number(n.data.value),
		chainId: Number(n.data.chainId),
		data: n.data.data,
		requestId: t.requestId
	};
}, m = (e) => e.steps.flatMap((({ requestId: e, items: t = [] }) => t.filter((({ status: e }) => e === "incomplete")).map((({ data: { from: t, to: n, value: r, chainId: i, data: a } }) => ({
	from: t,
	to: n,
	value: Number(r),
	chainId: Number(i),
	data: a,
	requestId: e
})))));
async function h({ requestId: e, isTestnet: t }) {
	let n = await fetch((t ? d : u) + "/intents/status/v3?requestId=" + encodeURIComponent(e)), r = await n.json();
	if (!n.ok) throw "message" in r && typeof r.message == "string" ? Error(r.message) : Error("Error fetching request from relay");
	switch (r.status) {
		case "refund":
		case "waiting":
		case "success": return r.status;
		case "failure": return r.refundFailReason ? "failure" : "pending";
		case "delayed":
		case "pending":
		case "depositing":
		case "submitted":
		case "unknown": return "pending";
		default: return console.warn(`Unexpected Relay request status: ${r.status}`), "pending";
	}
}
function g({ transactionHash: e, requestId: t, isTestnet: n, bridgingStatus: r, setBridgingStatus: a, onSuccess: o, onFailure: s }) {
	(0, i.useEffect)((() => {
		if (e && r) {
			if (!t) return console.error("Relay quote has no requestId, so the bridge status cannot be polled"), void s({ error: new _(e, n) });
			if ([
				"delayed",
				"waiting",
				"pending"
			].includes(r)) {
				let e = setInterval((async () => {
					try {
						a(await h({
							requestId: t,
							isTestnet: n
						}));
					} catch (e) {
						console.error(e);
					}
				}), 1e3);
				return () => clearInterval(e);
			}
			r === "success" ? o({ transactionHash: e }) : ["refund", "failure"].includes(r) && s({ error: new _(e, n) });
		}
	}), [
		r,
		e,
		t,
		n
	]);
}
var _ = class extends n {
	constructor(e, t) {
		super("We were unable to complete the bridging transaction. Funds will be refunded on your wallet.", void 0, r.TRANSACTION_FAILURE), this.relayLink = t ? `https://testnets.relay.link/transaction/${e}` : `https://relay.link/transaction/${e}`;
	}
};
export { p as a, l as c, g as i, o as l, f as n, _ as o, m as r, s, a as t };
