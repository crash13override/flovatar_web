import "./rolldown-runtime-Dio7Ijwn.js";
import { n as e } from "./dist-CimwGqRv.js";
import { b as t } from "./index.es-BXbpsekd.js";
import { A as n, G as r, L as i, M as a, R as o, T as s, Y as c, _ as l, b as u, d, h as f, k as p, l as m, m as h, r as g, w as _, y as v } from "./ApiController-DuaXVUld.js";
// node_modules/@reown/appkit-controllers/node_modules/@walletconnect/universal-provider/dist/index.js
e(), t();
// node_modules/@reown/appkit-controllers/dist/esm/src/utils/SIWXUtil.js
var y = null, b = {
	getSIWX() {
		return n.state.siwx;
	},
	async initializeIfEnabled(e = g.getActiveCaipAddress()) {
		let t = n.state.siwx;
		if (!(t && e)) return;
		let [r, i, a] = e.split(":");
		if (g.checkIfSupportedNetwork(r, `${r}:${i}`)) try {
			if (n.state.remoteFeatures?.emailCapture) {
				let e = g.getAccountData(r)?.user;
				await l.open({
					view: "DataCapture",
					data: { email: e?.email ?? void 0 }
				});
				return;
			}
			if (y && await y, (await t.getSessions(`${r}:${i}`, a)).length) return;
			await l.open({ view: "SIWXSignMessage" });
		} catch (e) {
			console.error("SIWXUtil:initializeIfEnabled", e), v.sendEvent({
				type: "track",
				event: "SIWX_AUTH_ERROR",
				properties: this.getSIWXEventProperties(e)
			}), await m._getClient()?.disconnect().catch(console.error), u.reset("Connect"), _.showError("A problem occurred while trying initialize authentication");
		}
	},
	async isAuthenticated(e = g.getActiveCaipAddress()) {
		if (!n.state.siwx || !e) return !0;
		let { chainNamespace: t, chainId: i, address: a } = r.parseCaipAddress(e), o = `${t}:${i}`;
		return (await b.getSessions({
			address: a,
			caipNetworkId: o
		})).length > 0;
	},
	async requestSignMessage() {
		let e = n.state.siwx, t = a.getPlainAddress(g.getActiveCaipAddress()), r = d();
		if (!e) throw Error("SIWX is not enabled");
		if (!t) throw Error("No ActiveCaipAddress found");
		if (!r) throw Error("No ActiveCaipNetwork or client found");
		try {
			let n = await e.createMessage({
				chainId: r.caipNetworkId,
				accountAddress: t
			}), i = n.toString(), a = "";
			e.signMessage ? a = await e.signMessage({
				message: i,
				chainId: r.caipNetworkId,
				accountAddress: t
			}) : (f.getConnectorId(r.chainNamespace) === c.CONNECTOR_ID.AUTH && u.pushTransactionStack({}), a = await m.signMessage(i) || ""), await e.addSession({
				data: n,
				message: i,
				signature: a
			}), g.setLastConnectedSIWECaipNetwork(r), l.close(), v.sendEvent({
				type: "track",
				event: "SIWX_AUTH_SUCCESS",
				properties: this.getSIWXEventProperties()
			});
		} catch (e) {
			l.state.open && u.state.view !== "ApproveTransaction" || await l.open({ view: "SIWXSignMessage" }), _.showError("Error signing message"), v.sendEvent({
				type: "track",
				event: "SIWX_AUTH_ERROR",
				properties: this.getSIWXEventProperties(e)
			}), console.error("SWIXUtil:requestSignMessage", e);
		}
	},
	async cancelSignMessage() {
		try {
			let e = this.getSIWX();
			if (e?.getRequired?.()) {
				let t = g.getLastConnectedSIWECaipNetwork();
				if (t) {
					let n = await e?.getSessions(t?.caipNetworkId, a.getPlainAddress(g.getActiveCaipAddress()) || "");
					n && n.length > 0 ? await g.switchActiveNetwork(t) : await m.disconnect();
				} else await m.disconnect();
			} else l.close();
			l.close(), v.sendEvent({
				event: "CLICK_CANCEL_SIWX",
				type: "track",
				properties: this.getSIWXEventProperties()
			});
		} catch (e) {
			console.error("SIWXUtil:cancelSignMessage", e);
		}
	},
	async getAllSessions() {
		let e = this.getSIWX(), t = g.getAllRequestedCaipNetworks(), n = [];
		return await Promise.all(t.map(async (t) => {
			let r = await e?.getSessions(t.caipNetworkId, a.getPlainAddress(g.getActiveCaipAddress()) || "");
			r && n.push(...r);
		})), n;
	},
	async getSessions(e) {
		let t = n.state.siwx, r = e?.address;
		if (!r) {
			let e = g.getActiveCaipAddress();
			r = a.getPlainAddress(e);
		}
		let i = e?.caipNetworkId;
		return i ||= g.getActiveCaipNetwork()?.caipNetworkId, t && r && i ? t.getSessions(i, r) : [];
	},
	async isSIWXCloseDisabled() {
		let e = this.getSIWX();
		if (e) {
			let t = u.state.view === "ApproveTransaction", n = u.state.view === "SIWXSignMessage";
			if (t || n) return e.getRequired?.() && (await this.getSessions()).length === 0;
		}
		return !1;
	},
	async authConnectorAuthenticate({ authConnector: e, chainId: t, socialUri: r, preferredAccountType: i, chainNamespace: a }) {
		let o = b.getSIWX(), s = d();
		if (!o || !a.includes(c.CHAIN.EVM) || n.state.remoteFeatures?.emailCapture) {
			let n = await e.connect({
				chainId: t,
				socialUri: r,
				preferredAccountType: i
			});
			return {
				address: n.address,
				chainId: n.chainId,
				accounts: n.accounts
			};
		}
		let l = `${a}:${t}`, u = await o.createMessage({
			chainId: l,
			accountAddress: "<<AccountAddress>>"
		}), f = {
			accountAddress: u.accountAddress,
			chainId: u.chainId,
			domain: u.domain,
			uri: u.uri,
			version: u.version,
			nonce: u.nonce,
			notBefore: u.notBefore,
			statement: u.statement,
			resources: u.resources,
			requestId: u.requestId,
			issuedAt: u.issuedAt,
			expirationTime: u.expirationTime,
			serializedMessage: u.toString()
		}, p = await e.connect({
			chainId: t,
			socialUri: r,
			siwxMessage: f,
			preferredAccountType: i
		});
		return f.accountAddress = p.address, f.serializedMessage = p.message || "", p.signature && p.message && await b.addEmbeddedWalletSession(f, p.message, p.signature), g.setLastConnectedSIWECaipNetwork(s), {
			address: p.address,
			chainId: p.chainId,
			accounts: p.accounts
		};
	},
	async addEmbeddedWalletSession(e, t, n) {
		if (y) return y;
		let r = b.getSIWX();
		return r ? (y = r.addSession({
			data: e,
			message: t,
			signature: n
		}).finally(() => {
			y = null;
		}), y) : Promise.resolve();
	},
	async universalProviderAuthenticate({ universalProvider: e, chains: t, methods: n }) {
		let r = b.getSIWX(), i = d(), a = new Set(t.map((e) => e.split(":")[0]));
		if (!r || a.size !== 1 || !a.has("eip155")) return !1;
		let o = await r.createMessage({
			chainId: d()?.caipNetworkId || "",
			accountAddress: ""
		}), s = await e.authenticate({
			nonce: o.nonce,
			domain: o.domain,
			uri: o.uri,
			exp: o.expirationTime,
			iat: o.issuedAt,
			nbf: o.notBefore,
			requestId: o.requestId,
			version: o.version,
			resources: o.resources,
			statement: o.statement,
			chainId: o.chainId,
			methods: n,
			chains: [o.chainId, ...t.filter((e) => e !== o.chainId)]
		});
		_.showLoading("Authenticating...", { autoClose: !1 });
		let c = {
			...s.session.peer.metadata,
			name: s.session.peer.metadata.name,
			icon: s.session.peer.metadata.icons?.[0],
			type: "WALLET_CONNECT"
		};
		if (g.setAccountProp("connectedWalletInfo", c, Array.from(a)[0]), s?.auths?.length) {
			let t = s.auths.map((t) => {
				let n = e.client.formatAuthMessage({
					request: t.p,
					iss: t.p.iss
				});
				return {
					data: {
						...t.p,
						accountAddress: t.p.iss.split(":").slice(-1).join(""),
						chainId: t.p.iss.split(":").slice(2, 4).join(":"),
						uri: t.p.aud ?? "",
						version: t.p.version || o.version,
						expirationTime: t.p.exp,
						issuedAt: t.p.iat,
						notBefore: t.p.nbf
					},
					message: n,
					signature: t.s.s,
					cacao: t
				};
			});
			try {
				await r.setSessions(t), i && g.setLastConnectedSIWECaipNetwork(i), v.sendEvent({
					type: "track",
					event: "SIWX_AUTH_SUCCESS",
					properties: b.getSIWXEventProperties()
				});
			} catch (t) {
				throw console.error("SIWX:universalProviderAuth - failed to set sessions", t), v.sendEvent({
					type: "track",
					event: "SIWX_AUTH_ERROR",
					properties: b.getSIWXEventProperties(t)
				}), await e.disconnect().catch(console.error), t;
			} finally {
				_.hide();
			}
		}
		return !0;
	},
	getSIWXEventProperties(e) {
		let t = g.state.activeChain;
		if (!t) throw Error("SIWXUtil:getSIWXEventProperties - namespace is required");
		return {
			network: g.state.activeCaipNetwork?.caipNetworkId || "",
			isSmartAccount: h(t) === s.ACCOUNT_TYPES.SMART_ACCOUNT,
			message: e ? a.parseError(e) : void 0
		};
	},
	async clearSessions() {
		let e = this.getSIWX();
		e && await e.setSessions([]);
	}
}, x = o({
	message: "",
	variant: "info",
	open: !1
}), S = p({
	state: x,
	subscribeKey(e, t) {
		return i(x, e, t);
	},
	open(e, t) {
		let { debug: r } = n.state, { code: i, displayMessage: a, debugMessage: o } = e;
		if (a && r && (x.message = a, x.variant = t, x.open = !0), o) {
			if (!c.IS_DEVELOPMENT) return;
			let e = typeof o == "function" ? o() : o, n = i ? { code: i } : void 0;
			t === "error" ? console.error(e, n) : t === "warning" ? console.warn(e, n) : console.info(e, n);
		}
	},
	warn(e, t, n) {
		x.open = !0, x.message = e, x.variant = "warning", t && console.warn(t, n);
	},
	close() {
		x.open = !1, x.message = "", x.variant = "info";
	}
});
export { b as n, S as t };
