import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./dist-CimwGqRv.js";
import { n as r } from "./jsx-runtime-DGf0nAQJ.js";
import { H as i, _ as a, a as o, c as s, i as c, n as l, o as u, rt as d, s as f, t as p, u as m, vt as h } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { C as g, G as _, H as v, T as y, Z as b, _ as x, a as S, at as C, c as ee, et as w, f as te, j as ne, k as T, l as re, n as ie, o as ae, st as E, tt as oe, v as D } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { M as se, m as ce, r as le } from "./getAddress-CHQ-dWP5.js";
import { i as O, n as ue, s as k } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { i as de, l as A } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { H as fe, M as pe, P as me, R as he, U as ge, W as _e, _ as ve, a as ye, g as j, k as be, l as xe, p as Se, z as Ce } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { C as we, h as Te, y as Ee } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as De } from "./esm-CAs-TvtG.js";
import { n as Oe } from "./esm-RZFNv95X.js";
import { t as ke } from "./use-sign-with-user-signer-CBBx1z2N-D-loc6lK.js";
// node_modules/@privy-io/react-auth/dist/esm/use-mfa-for-wallet-export-6FyFNZwd.mjs
var M = /* @__PURE__ */ e(r(), 1), Ae = () => {
	let e = l(T().mfa), t = l((0, M.useContext)(f)), n = l(E());
	return (0, M.useCallback)((async () => {
		if (e.current.enforcementMode !== "POLICY_BASED") return !0;
		let r = y();
		if (!r) throw new O("User must be authenticated before exporting their wallet");
		if (!r.mfaMethods.length) {
			if (!e.current.methods.length) throw new O("Enable an MFA method for this app before exporting a wallet.");
			let { user: n } = await u(t.current);
			if (n?.id !== r.id || !n.mfaMethods.length) throw new O("MFA enrollment is required before exporting a wallet.");
		}
		let { client: i, walletProxy: a } = n.current, o = await i.getAccessToken();
		if (!o || !a || y()?.id !== r.id) throw new O("Must have valid access token to export a wallet.");
		if (await a.verifyMfa({ accessToken: o }), y()?.id !== r.id) throw new O("User must be authenticated before exporting their wallet");
		return !1;
	}), []);
};
// node_modules/@privy-io/react-auth/dist/esm/use-unlink-wallet-CZNX5rIT.mjs
function je(e) {
	return ["ethereum", "solana"].includes(e.chainType);
}
function Me() {
	let { user: e, getAccessToken: t } = g(), { walletProxy: n, openModal: r, client: i } = E(), { setModalData: a } = x(), o = T(), s = Ae();
	return (0, M.useMemo)((() => ({ exportWallet: async (c) => {
		if (!e) throw Error("User must be authenticated before exporting their Privy wallet");
		c && "target" in c && c && (c = void 0);
		let l = c?.address ? D(e, c.address) : ae(e);
		if (!l) throw new O("User must have an embedded wallet.");
		let u = l.address, { entropyId: d, entropyIdVerifier: f } = A(e, l), p = v(l);
		if (!u) throw Error("User does not have an HD Ethereum wallet. To export an imported wallet, pass the `address` of the wallet to `exportWallet`.");
		if (!le(u)) throw Error("Must provide a valid Ethereum address.");
		if (!await t() || !n) throw Error("Must have valid access token.");
		if (!je(l)) throw Error(`Export is not supported for ${l.chainType} wallets`);
		let m = await s();
		return new Promise(((e, t) => {
			let n = {
				recoveryMethod: l.recoveryMethod,
				connectingWalletAddress: l.address,
				isUnifiedWallet: p,
				entropyId: d,
				entropyIdVerifier: f,
				onCompleteNavigateTo: "EmbeddedWalletKeyExportScreen",
				onFailure: t,
				shouldForceMFA: m
			};
			a({
				keyExport: {
					appId: o.id,
					appClientId: o.appClientId,
					origin: i.apiUrl,
					address: l.address,
					entropyId: d,
					entropyIdVerifier: f,
					hdWalletIndex: l.walletIndex,
					chainType: l.chainType,
					walletId: l.id,
					isUnifiedWallet: p,
					imported: l.imported,
					onSuccess: e,
					onFailure: t,
					showBackButton: c?.showBackButton
				},
				connectWallet: n
			}), r("EmbeddedWalletConnectingScreen");
		}));
	} })), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s
	]);
}
var Ne = () => {
	let { authenticated: e, user: t } = g(), { openModal: n, inProgressAuthFlowRef: r, inProgressLoginOrLinkMethodRef: i } = E(), a = o();
	return { update: (0, M.useCallback)((() => {
		if (!e) throw a("linkAccount", "onError", k.MUST_BE_AUTHENTICATED, { linkMethod: "email" }), new O("User must be authenticated before linking an account.");
		if (!t?.email) throw new O("User does not have an email linked to their account.");
		r.current = "update", i.current = "email", n("UpdateEmailScreen");
	}), [
		e,
		a,
		r,
		i,
		n,
		t
	]) };
}, Pe = () => {
	let { authenticated: e, user: t } = g(), { openModal: n, inProgressAuthFlowRef: r, inProgressLoginOrLinkMethodRef: i } = E(), a = o();
	return { update: (0, M.useCallback)((() => {
		if (!e) throw a("linkAccount", "onError", k.MUST_BE_AUTHENTICATED, { linkMethod: "sms" }), new O("User must be authenticated before linking an account.");
		if (!t?.phone) throw new O("User does not have a phone number linked to their account.");
		r.current = "update", i.current = "sms", n("UpdatePhoneScreen");
	}), [
		e,
		a,
		r,
		i,
		n,
		t
	]) };
}, Fe = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ address: n }) => {
		let r;
		return t(r = n.startsWith("0x") ? await e.unlinkEthereumWallet(n) : await e.unlinkSolanaWallet(n)), r;
	}), [e, t]) };
}, Ie = (e, { chainType: t, walletIndex: n } = {}) => e?.linkedAccounts.filter(((e) => !(e.type !== "wallet" || e.walletClientType !== "privy" || !1 === e.userCanSign || n !== void 0 && e.walletIndex !== n || t !== void 0 && e.chainType !== t))) ?? [], Le = /*#__PURE__*/ (0, M.createContext)(!1), Re = () => {
	if ((0, M.useContext)(Le)) throw new O("Multiple PrivyProvider instances found", "Found multiple instances of PrivyProvider, ensure there is only one mounted in your application tree.");
};
function ze() {
	let e = (0, M.useContext)(Le), t = E(), n = de(((e) => e.ethereumEmbedded)), r = de(((e) => e.ethereumExternal)), i = de(((e) => e.areExternalConnectorsReady)), a = ne(((e) => e.user)), o = ne(((e) => e.hasResolvedInitialUser)), s = (0, M.useMemo)((() => [...n, ...r].sort(((e, t) => t.connectedAt - e.connectedAt))), [n, r]), c = Ie(a, { chainType: "ethereum" }).length > 0, l = n.length > 0, u = !!i && !!o && !!t.walletProxy && (!c || l);
	return e ? (0, M.useMemo)((() => ({
		wallets: s,
		ready: u
	})), [s, u]) : (console.warn("`useWallets` was called outside the PrivyProvider component"), {
		wallets: [],
		ready: !1
	});
}
// node_modules/@privy-io/react-auth/dist/esm/useWallets-DA6JWIHQ.mjs
t();
var Be = [
	"solana:mainnet",
	"solana:devnet",
	"solana:testnet"
], Ve = () => {
	let e = c.getState().mfaEnrollmentPromise, t = y();
	e?.resolve({ user: t }), c.setState({
		mfaEnrollmentPromise: null,
		mfaEnrollmentUiOpen: !1
	});
}, He = class {
	async authenticate() {
		if (!this.api) throw new O("Auth flow has no API instance");
		try {
			return await this.api.post(ge, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: this.meta.codeVerifier,
				provider: this.meta.provider,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw ue(e);
		}
	}
	async link() {
		if (!this.api) throw new O("Auth flow has no API instance");
		try {
			return await this.api.post(_e, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: this.meta.codeVerifier,
				provider: this.meta.provider
			});
		} catch (e) {
			throw ue(e);
		}
	}
	constructor(e) {
		this.meta = e;
	}
};
async function Ue({ api: e, requesterAppId: t, providerAppId: n }) {
	let r = (await e.get(`/api/v1/apps/${t}/cross-app/connections`)).connections.find(((e) => e.provider_app_id === n));
	if (!r) throw new O("Invalid connected app");
	return {
		name: r.provider_app_name,
		logoUrl: r.provider_app_icon_url || void 0,
		apiUrl: r.provider_app_custom_api_url,
		readOnly: r.read_only,
		customAuthAuthorizeUrl: r.provider_app_custom_auth_authorize_url,
		customAuthTransactUrl: r.provider_app_custom_auth_transact_url
	};
}
async function We({ api: e, appId: t }) {
	let n = ye(), r = he(), i = await Se(n);
	try {
		let { url: a } = await e.post(fe, {
			provider: `privy:${t}`,
			redirect_to: window.location.href,
			code_challenge: i,
			state_code: r
		});
		return {
			url: a,
			stateCode: r,
			codeVerifier: n
		};
	} catch (e) {
		throw ue(e);
	}
}
async function Ge({ appId: e, stateCode: t, codeVerifier: n, authorizationCode: r, action: i, client: a, disableSignup: o }) {
	if (!r || !t) throw new O("[Cross-App AuthFlow] Authorization and state codes code must be set prior to calling authenicate.");
	if (r === "undefined") throw new O("User denied confirmation during cross-app auth flow");
	try {
		let s = new He({
			authorizationCode: r,
			stateCode: t,
			codeVerifier: n,
			provider: `privy:${e}`,
			disableSignup: !!o
		});
		a.startAuthFlow(s);
		let c = (i === "link" ? await a.link() : await a.authenticate()).oAuthTokens?.accessToken;
		return console.debug(), c;
	} catch (e) {
		let t = ue(e);
		throw t.privyErrorCode === k.ACCOUNT_TRANSFER_REQUIRED ? t : t.privyErrorCode ? new O(t.message || "Invalid code during cross-app auth flow.", void 0, t.privyErrorCode) : t.message === "User denied confirmation during cross-app auth flow" ? new O("Invalid code during cross-app auth flow.", void 0, k.OAUTH_USER_DENIED) : new O("Invalid code during cross-app auth flow.", void 0, k.UNKNOWN_AUTH_ERROR);
	}
}
var Ke = async ({ user: e, accessToken: t, proxy: n, refreshSessionAndUser: r, privy: a, appConfig: o, recoverEmbeddedWallet: s, setUser: c, walletIndex: l, chainType: u, recoveryMethod: d, recoveryPassword: f, recoveryAccessToken: p, idempotencyKey: m, additionalSigners: h }) => {
	let g;
	if (o.embeddedWallets.mode === "user-controlled-server-wallets-only") g = (await i(a, {
		request: {
			chain_type: u,
			additional_signers: h ? Te(h) : void 0
		},
		headers: l === 0 && m ? { "privy-idempotency-key": m } : void 0
	})).id;
	else if (l === 0) {
		if (u === "ethereum") {
			let r = S(e);
			r && await s({ address: r.address }), await n.create({
				accessToken: t,
				solanaAddress: r?.address,
				recoveryMethod: d,
				recoveryPassword: f,
				recoveryAccessToken: p
			});
		} else {
			if (u !== "solana") throw Error("Invalid input to create wallet");
			{
				let r = w(e);
				r && await s({ address: r.address }), await n.createSolana({
					accessToken: t,
					ethereumAddress: r?.address,
					recoveryMethod: d,
					recoveryPassword: f,
					recoveryAccessToken: p
				});
			}
		}
	} else {
		let { entropyId: r, entropyIdVerifier: i } = A(e);
		await s(), await n.addWallet({
			accessToken: t,
			entropyId: r,
			entropyIdVerifier: i,
			chainType: u,
			hdWalletIndex: l
		});
	}
	let _ = await r(), v = Ie(_, { chainType: u }).find(((e) => g === void 0 ? e.walletIndex === l : e.id === g));
	if (!_ || !v) throw new O("Created wallet was not found in the updated user.", void 0, k.UNKNOWN_EMBEDDED_WALLET_ERROR);
	return c(_), {
		user: _,
		account: v
	};
}, qe = () => {
	let { client: e, walletProxy: t, setUser: n, openModal: r, closePrivyModal: i } = E(), { setModalData: a } = x(), o = T(), s = (0, M.useMemo)((() => ({
		async initEnrollmentWithSms(n) {
			let r = await e.getAccessToken();
			if (!r) throw Error("Must have valid access token to enroll in MFA");
			if (!t) throw Error("SDK not yet ready");
			await t.initEnrollMfa({
				method: "sms",
				accessToken: r,
				phoneNumber: n.phoneNumber
			});
		},
		async initEnrollmentWithTotp() {
			let n = await e.getAccessToken();
			if (!n) throw Error("Must have valid access token to enroll in MFA");
			if (!t) throw Error("SDK not yet ready");
			let r = await t.initEnrollMfa({
				method: "totp",
				accessToken: n
			});
			return {
				secret: r.secret,
				authUrl: r.authUrl
			};
		},
		async initEnrollmentWithPasskey() {},
		async submitEnrollmentWithSms(r) {
			let i = await e.getAccessToken();
			if (!i) throw Error("Must have valid access token to enroll in MFA");
			if (!t) throw Error("SDK not yet ready");
			await t.submitEnrollMfa({
				method: "sms",
				accessToken: i,
				phoneNumber: r.phoneNumber,
				code: r.mfaCode
			}), n(await e.getAuthenticatedUser()), Ve();
		},
		async submitEnrollmentWithTotp(r) {
			let i = await e.getAccessToken();
			if (!i) throw Error("Must have valid access token to enroll in MFA");
			if (!t) throw Error("SDK not yet ready");
			await t.submitEnrollMfa({
				method: "totp",
				accessToken: i,
				code: r.mfaCode
			}), n(await e.getAuthenticatedUser()), Ve();
		},
		async submitEnrollmentWithPasskey({ credentialIds: r }, i = {}) {
			let a = await e.getAccessToken();
			if (!a) throw Error("Must have valid access token to enroll in MFA");
			if (!t) throw Error("SDK not yet ready");
			await t.submitEnrollMfa({
				method: "passkey",
				accessToken: a,
				credentialIds: r,
				removeForLogin: i.removeForLogin
			}), n(await e.getAuthenticatedUser()), Ve();
		},
		async unenroll(r, i = {}) {
			let a = await e.getAccessToken();
			if (!a) throw Error("Must have valid access token to remove MFA");
			if (!t) throw Error("SDK not yet ready");
			r === "passkey" ? await t.submitEnrollMfa({
				method: "passkey",
				accessToken: a,
				credentialIds: [],
				removeForLogin: i.removeForLogin
			}) : await t.unenrollMfa({
				method: r,
				accessToken: a
			});
			let o = await e.getAuthenticatedUser();
			if (n(o), o && o.mfaMethods.length === 0) try {
				await t.clearMfa({ userId: o.id });
			} catch {}
		},
		cancelEnrollment: () => p(),
		enrollInMfa: (e) => new Promise(((t, n) => {
			if (!e) return p(), i(), void t();
			o.mfa.noPromptOnMfaRequired && console.warn("[Privy Warning] Triggering the 'showMfaEnrollmentModal' function when 'noPromptOnMfaRequired' is set to true is unexpected. If this is intentional, ensure that you are building custom UIs for MFA verification."), a({ mfaEnrollmentFlow: {
				mfaMethods: o.mfa.methods,
				shouldUnlinkOnUnenrollMfa: o.passkeys.shouldUnlinkOnUnenrollMfa,
				onSuccess: t,
				onFailure: n,
				initEnrollmentWithSms: s.initEnrollmentWithSms,
				initEnrollmentWithTotp: s.initEnrollmentWithTotp,
				initEnrollmentWithPasskey: s.initEnrollmentWithPasskey,
				submitEnrollmentWithSms: s.submitEnrollmentWithSms,
				submitEnrollmentWithTotp: s.submitEnrollmentWithTotp,
				submitEnrollmentWithPasskey: s.submitEnrollmentWithPasskey,
				unenroll: s.unenroll,
				onClose: () => s.enrollInMfa(!1)
			} }), r("MfaEnrollmentFlowScreen");
		}))
	})), [
		e,
		t,
		n,
		o,
		a,
		r,
		i
	]);
	return s;
}, Je = () => {
	let { user: e, authenticated: t } = g(), { client: n, privy: r, walletProxy: i, recoverEmbeddedWallet: a, isHeadlessSigning: o, openModal: c } = E(), { setModalData: l } = x(), u = (0, M.useContext)(f), d = xe();
	return (0, M.useCallback)(((f, p) => new Promise((async (m, h) => {
		let { requesterAppId: g } = p?.uiOptions || {}, _ = f.message, y = p?.address ? D(e, p.address) : ae(e);
		if (!y && p?.address !== void 0) {
			let e = ee(be(), p.address);
			if (e) try {
				let t = await (await e.getEthereumProvider()).request({
					method: "personal_sign",
					params: [_, e.address]
				});
				s(u, "signMessage", "onSuccess", { signature: t }), m({ signature: t });
				return;
			} catch (e) {
				s(u, "signMessage", "onError", k.UNABLE_TO_SIGN), h(e ?? new j("Unable to sign message"));
				return;
			}
		}
		if (!y) return void h(new O("No embedded or connected wallet found for address."));
		if (!t || !e) return s(u, "signMessage", "onError", k.MUST_BE_AUTHENTICATED), void h(Error("User must be authenticated before signing with a Privy wallet"));
		let b = y.address, x = y.walletIndex ?? 0, { entropyId: S, entropyIdVerifier: C } = A(e, y), w = v(y);
		if (typeof _ != "string" || _.length < 1) return s(u, "signMessage", "onError", k.INVALID_MESSAGE), void h(Error("Message must be a non-empty string"));
		let te = async () => {
			let e;
			if (!t) throw Error("User must be authenticated before signing with a Privy wallet");
			let o = await ve();
			if (!i || !o || !await a({ address: b })) throw Error("Unable to connect to wallet");
			if (n.createAnalyticsEvent({
				eventName: "embedded_wallet_sign_message_started",
				payload: {
					walletAddress: b,
					requesterAppId: g
				}
			}), w) {
				let t = se(f.message, { strict: !0 }), n = await d(r, (async ({ message: e }) => await i.signWithUserSigner({
					accessToken: o,
					requesterAppId: g,
					message: e
				})), {
					chain_type: "ethereum",
					method: "personal_sign",
					params: t ? {
						message: _.slice(2),
						encoding: "hex"
					} : {
						message: _,
						encoding: "utf-8"
					},
					wallet_id: y.id
				});
				if (!n.data || !("signature" in n.data)) throw new j("Unable to sign message");
				e = n.data.signature;
			} else {
				let { response: t } = await i.rpc({
					accessToken: o,
					entropyId: S,
					entropyIdVerifier: C,
					chainType: "ethereum",
					hdWalletIndex: x,
					requesterAppId: g,
					request: {
						method: "personal_sign",
						params: [_, b]
					}
				});
				e = t.data;
			}
			return n.createAnalyticsEvent({
				eventName: "embedded_wallet_sign_message_completed",
				payload: {
					walletAddress: b,
					requesterAppId: g
				}
			}), e;
		};
		if (o({ showWalletUIs: p?.uiOptions?.showWalletUIs })) try {
			let e = await te();
			s(u, "signMessage", "onSuccess", { signature: e }), m({ signature: e });
		} catch (e) {
			s(u, "signMessage", "onError", k.UNABLE_TO_SIGN), h(e ?? new j("Unable to sign message"));
		}
		else l({
			signMessage: {
				method: "personal_sign",
				data: _,
				confirmAndSign: te,
				onSuccess: (e) => {
					s(u, "signMessage", "onSuccess", { signature: e }), m({ signature: e });
				},
				onFailure: (e) => {
					s(u, "signMessage", "onError", k.UNABLE_TO_SIGN), h(e);
				},
				uiOptions: p?.uiOptions || {}
			},
			connectWallet: {
				recoveryMethod: y.recoveryMethod,
				connectingWalletAddress: b,
				entropyId: S,
				entropyIdVerifier: C,
				onCompleteNavigateTo: "SignRequestScreen",
				isUnifiedWallet: w,
				onFailure: (e) => {
					s(u, "signMessage", "onError", k.UNKNOWN_CONNECT_WALLET_ERROR), h(e);
				}
			}
		}), c("EmbeddedWalletConnectingScreen");
	}))), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		c,
		l,
		u,
		d
	]);
}, Ye = () => {
	let { user: e, authenticated: t } = g(), { client: n, privy: r, walletProxy: i, recoverEmbeddedWallet: a, isHeadlessSigning: o, openModal: c } = E(), { setModalData: l } = x(), u = (0, M.useContext)(f), d = xe();
	return (0, M.useCallback)(((f, p) => new Promise((async (m, h) => {
		let { requesterAppId: g } = p?.uiOptions || {}, _ = p?.address ? D(e, p.address) : ae(e);
		if (!_ && p?.address) {
			let e = ee(be(), p.address);
			if (e) try {
				let t = await e.getEthereumProvider(), n = Ee(f), r = await t.request({
					method: "eth_signTypedData_v4",
					params: [e.address, JSON.stringify(n, ((e, t) => typeof t == "bigint" ? t.toString() : t))]
				});
				s(u, "signTypedData", "onSuccess", { signature: r }), m({ signature: r });
				return;
			} catch (e) {
				s(u, "signTypedData", "onError", k.UNABLE_TO_SIGN), h(e ?? new j("Unable to sign typed data " + e));
				return;
			}
		}
		if (!_) return void h(new O("No embedded or connected wallet found for address."));
		if (!t || !e) return s(u, "signTypedData", "onError", k.MUST_BE_AUTHENTICATED), void h(Error("User must be authenticated before signing with a Privy wallet"));
		let y = _.address, b = _.walletIndex ?? 0, { entropyId: x, entropyIdVerifier: S } = A(e, _), C = v(_), w = Ee(f), te = async () => {
			let e;
			if (!t) throw Error("User must be authenticated before signing with a Privy wallet");
			let o = await ve();
			if (!i || !o || !await a({ address: y })) throw Error("Unable to connect to wallet");
			if (n.createAnalyticsEvent({
				eventName: "embedded_wallet_sign_typed_data_started",
				payload: {
					walletAddress: y,
					requesterAppId: g
				}
			}), C) {
				let { domain: t, types: n, primaryType: a, message: s } = w, c = await d(r, (async ({ message: e }) => await i.signWithUserSigner({
					accessToken: o,
					requesterAppId: g,
					message: e
				})), {
					chain_type: "ethereum",
					method: "eth_signTypedData_v4",
					params: { typed_data: {
						domain: t,
						types: n,
						primary_type: a,
						message: s
					} },
					wallet_id: _.id,
					...p?.signatureOptions ? { signature_options: p.signatureOptions } : {},
					...p?.caip2 ? { caip2: p.caip2 } : {}
				});
				if (!c.data || !("signature" in c.data)) throw new j("Unable to sign message");
				e = c.data.signature;
			} else {
				let { response: t } = await i.rpc({
					accessToken: o,
					entropyId: x,
					entropyIdVerifier: S,
					chainType: "ethereum",
					hdWalletIndex: b,
					requesterAppId: g,
					request: {
						method: "eth_signTypedData_v4",
						params: [y, w]
					}
				});
				e = t.data;
			}
			return n.createAnalyticsEvent({
				eventName: "embedded_wallet_sign_typed_data_completed",
				payload: {
					walletAddress: y,
					requesterAppId: g
				}
			}), e;
		};
		if (o({ showWalletUIs: p?.uiOptions?.showWalletUIs })) try {
			let e = await te();
			s(u, "signTypedData", "onSuccess", { signature: e }), m({ signature: e });
		} catch (e) {
			s(u, "signTypedData", "onError", k.UNABLE_TO_SIGN), h(e ?? new j("Unable to sign message"));
		}
		else l({
			signMessage: {
				method: "eth_signTypedData_v4",
				data: w,
				confirmAndSign: te,
				onSuccess: (e) => {
					s(u, "signTypedData", "onSuccess", { signature: e }), m({ signature: e });
				},
				onFailure: (e) => {
					s(u, "signTypedData", "onError", k.UNABLE_TO_SIGN), h(e);
				},
				uiOptions: p?.uiOptions || {}
			},
			connectWallet: {
				recoveryMethod: _.recoveryMethod,
				connectingWalletAddress: _.address,
				entropyId: x,
				isUnifiedWallet: C,
				entropyIdVerifier: S,
				onCompleteNavigateTo: "SignRequestScreen",
				onFailure: (e) => {
					s(u, "signMessage", "onError", k.UNKNOWN_CONNECT_WALLET_ERROR), h(e);
				}
			}
		}), c("EmbeddedWalletConnectingScreen");
	}))), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		c,
		l,
		u,
		d
	]);
}, Xe = async ({ user: e, address: t, client: n, request: r, requesterAppId: i, reconnect: a }) => {
	n.createAnalyticsEvent({
		eventName: "cross_app_request_started",
		payload: {
			address: t,
			method: r.method
		}
	});
	let o = e?.linkedAccounts.find(((e) => e.type === "cross_app" && (e.embeddedWallets.some(((e) => e.address === t)) || e.smartWallets.some(((e) => e.address === t)))));
	if (!e || !o) throw n.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Cannot request a signature with this wallet address",
			address: t
		}
	}), new O("Cannot request a signature with this wallet address");
	let s = n.getProviderAccessToken(o.providerApp.id), c = await Ue({
		api: n.api,
		requesterAppId: i,
		providerAppId: o.providerApp.id
	});
	if (!s) {
		if (c.readOnly) throw console.error("cannot transact against a read-only provider app"), new O("Cannot transact against a read-only provider app");
		await a({
			appId: o.providerApp.id,
			action: "link"
		}) && (s = n.getProviderAccessToken(o.providerApp.id));
	}
	if (!s) throw n.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Transactions require a valid token",
			address: t
		}
	}), new O("Transactions require a valid token");
	let l = new URL(c.customAuthTransactUrl || `${c.apiUrl}/oauth/transact`);
	l.searchParams.set("token", s || ""), l.searchParams.set("request", Ze(r));
	let u = De({ location: l.href });
	if (!u) throw n.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Missing token",
			address: t
		}
	}), new O("Failed to initialize signature request");
	return new Promise(((e, i) => {
		let a = setTimeout((() => {
			l(), i(new O("Request timeout")), n.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: "Request timeout",
					address: t
				}
			});
		}), 12e4), s = setInterval((() => {
			u.closed && (l(), i(new O("User rejected request")), n.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: "User rejected request",
					address: t
				}
			}));
		}), 300), c = (a) => {
			a.data && (a.data.token?.action === "set" && a.data.token?.value !== void 0 ? n.storeProviderAccessToken(o.providerApp.id, a.data.token.value) : a.data.token?.action === "clear" && n.storeProviderAccessToken(o.providerApp.id, null), a.data.type === "PRIVY_CROSS_APP_ACTION_RESPONSE" && a.data.result && (l(), e(a.data.result), n.createAnalyticsEvent({
				eventName: "cross_app_request_success",
				payload: {
					address: t,
					method: r.method
				}
			})), a.data.type === "PRIVY_CROSS_APP_ACTION_ERROR" && a.data.error && (l(), i(a.data.error), n.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: a.data.error,
					address: t
				}
			})));
		};
		window.addEventListener("message", c);
		let l = () => {
			u.close(), clearInterval(s), clearTimeout(a), window.removeEventListener("message", c);
		};
	}));
}, Ze = (e) => JSON.stringify({
	content: { request: { request: Qe(e, ce) } },
	timestamp: Date.now(),
	callbackUrl: window.origin
}), Qe = (e, t) => typeof e == "bigint" ? t(e) : Array.isArray(e) ? e.map(((e) => Qe(e, t))) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map((([e, n]) => [e, Qe(n, t)]))) : e, $e = () => {
	let { user: e, getAccessToken: t } = g(), { client: n, setUser: r, openModal: i, inProgressAuthFlowRef: a, inProgressLoginOrLinkMethodRef: s } = E(), c = T(), l = o(), { setModalData: u } = x(), d = (0, M.useCallback)(((t) => e?.linkedAccounts.some(((e) => e.type === "cross_app" && e.smartWallets.some(((e) => e.address === t)))) ?? !1), [e]), f = (0, M.useCallback)((async ({ appId: e, action: r, disableSignup: o }) => {
		let d = await t();
		if (r === "link" && !d) throw l("linkAccount", "onError", k.MUST_BE_AUTHENTICATED, { linkMethod: `privy:${e}` }), new O("User must be authenticated before linking an account.");
		if (r === "login" && d) throw l("login", "onError", k.UNKNOWN_AUTH_ERROR), new O("Attempted to log in, but user is already logged in. Use a `link` helper instead.");
		s.current = `privy:${e}`, a.current = r;
		let f = De();
		return n.createAnalyticsEvent({
			eventName: "cross_app_auth_started",
			payload: { providerAppId: e }
		}), new Promise((async (t, a) => {
			let { name: s, logoUrl: l } = await Ue({
				api: n.api,
				providerAppId: e,
				requesterAppId: c.id
			});
			u({ crossAppAuth: {
				appId: e,
				name: s,
				logoUrl: l,
				action: r,
				popup: f,
				disableSignup: o,
				onSuccess: t,
				onError: a
			} }), i("CrossAppAuthScreen");
		}));
	}), [
		t,
		l,
		s,
		a,
		n,
		c.id,
		u,
		i
	]), p = (0, M.useCallback)((async ({ subject: t }) => {
		let i = e?.linkedAccounts.find(((e) => e.type === "cross_app" && e.subject === t))?.providerApp;
		if (!i) throw new O("Invalid subject");
		n.storeProviderAccessToken(i.id, null);
		let a = await n.unlinkOAuth(`privy:${i.id}`, t);
		return r(a), a;
	}), [
		e,
		n,
		r
	]), m = (0, M.useCallback)(((t, { address: r, chainId: i }) => Xe({
		user: e,
		client: n,
		address: r,
		requesterAppId: c.id,
		request: {
			method: d(r) ? "privy_signSmartWalletMessage" : "personal_sign",
			params: [t, r],
			chainId: i
		},
		reconnect: f
	})), [
		e,
		n,
		c.id,
		d,
		f
	]), h = (0, M.useCallback)(((t, { address: r, chainId: i }) => {
		let a = Ee(t);
		return Xe({
			user: e,
			client: n,
			address: r,
			requesterAppId: c.id,
			request: {
				method: d(r) ? "privy_signSmartWalletTypedData" : "eth_signTypedData_v4",
				params: [r, a],
				chainId: i
			},
			reconnect: f
		});
	}), [
		e,
		n,
		c.id,
		d,
		f
	]), _ = (0, M.useCallback)(((t, { address: r }) => Xe({
		user: e,
		client: n,
		address: r,
		requesterAppId: c.id,
		request: {
			method: d(r) ? "privy_sendSmartWalletTx" : "eth_sendTransaction",
			params: [t],
			chainId: t.chainId
		},
		reconnect: f
	})), [
		e,
		n,
		c.id,
		d,
		f
	]), v = (0, M.useCallback)(((t, { address: r }) => Xe({
		user: e,
		client: n,
		address: r,
		requesterAppId: c.id,
		request: {
			method: d(r) ? "privy_signSmartWalletTx" : "eth_signTransaction",
			params: [t],
			chainId: t.chainId
		},
		reconnect: f
	})), [
		e,
		n,
		c.id,
		d,
		f
	]);
	return (0, M.useMemo)((() => ({
		startCrossAppAuthFlow: f,
		unlinkCrossAppAccount: p,
		signMessageWithCrossAppWallet: m,
		signTypedDataWithCrossAppWallet: h,
		sendTransactionWithCrossAppWallet: _,
		signTransactionWithCrossAppWallet: v
	})), [
		f,
		p,
		m,
		h,
		_,
		v
	]);
}, et = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ address: n }) => {
		let r = await e.unlinkEmail(n);
		return t(r), r;
	}), [e, t]) };
}, tt = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ fid: n }) => {
		let r = await e.unlinkFarcaster(n);
		return t(r), r;
	}), [e, t]) };
}, nt = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ provider: n, subject: r }) => {
		let i = await e.unlinkOAuth(n, r);
		return t(i), i;
	}), [e, t]) };
}, rt = () => {
	let { client: e, setUser: t, walletProxy: n } = E(), { getAccessToken: r } = g(), i = T()?.passkeys?.shouldUnenrollMfaOnUnlink ?? !1;
	return { unlink: (0, M.useCallback)((async ({ credentialId: a }) => {
		let o = await r();
		if (!o) throw Error("Must have valid access token to enroll in MFA");
		if (!n) throw Error("Wallet proxy not initialized.");
		await n.unlinkPasskeyAccount({
			credentialId: a,
			accessToken: o,
			removeAsMfa: i
		});
		let s = await e.getAuthenticatedUser();
		return t(s), s;
	}), [
		i,
		e,
		r,
		t,
		n
	]) };
}, it = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ phoneNumber: n }) => {
		let r = await e.unlinkPhone(n);
		return t(r), r;
	}), [e, t]) };
}, at = () => {
	let { client: e, setUser: t } = E();
	return { unlink: (0, M.useCallback)((async ({ telegramUserId: n }) => {
		let r = await e.unlinkTelegram(n);
		return t(r), r;
	}), [e, t]) };
}, ot = (e) => e.reduce(((e, t) => !e || e.walletIndex < t.walletIndex ? t : e), null), st = async ({ accessToken: e, appConfig: t, privy: n, emitPrivyEvent: r, proxy: i, refreshSessionAndUser: a, recoverEmbeddedWallet: o, user: s, walletIndex: c, setModalData: l, openModal: u, chainType: d, setUser: f, idempotencyKey: p, additionalSigners: m }) => {
	if (c < 0) throw r("createWallet", "onError", k.EMBEDDED_WALLET_CREATE_ERROR), Error(`A negative walletIndex (${c}) is invalid.`);
	let h = t.embeddedWallets.mode === "user-controlled-server-wallets-only", g = oe(s), _ = Ie(s).some(((e) => !e.imported));
	if (!h && c > 0 && !g && !_) throw r("createWallet", "onError", k.EMBEDDED_WALLET_NOT_FOUND), Error("Must have an existing embedded wallet to create an additional wallet.");
	if (t.embeddedWallets.requireUserOwnedRecoveryOnCreate && t.embeddedWallets.mode === "user-controlled-server-wallets-only") throw r("createWallet", "onError", k.EMBEDDED_WALLET_CREATE_ERROR), Error("User owned recovery not yet supported for this app.");
	if (!g && t.embeddedWallets.requireUserOwnedRecoveryOnCreate) return await ct({
		emitPrivyEvent: r,
		setModalData: l,
		openModal: u,
		chainType: d
	});
	let v = h ? void 0 : Ie(s, {
		chainType: d,
		walletIndex: c
	})[0];
	if (v) return {
		user: s,
		account: v
	};
	if (c === 0 && !i) return ct({
		emitPrivyEvent: r,
		setModalData: l,
		openModal: u,
		chainType: d
	});
	if (!i) throw r("createWallet", "onError", k.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
	return Ke({
		appConfig: t,
		walletIndex: c,
		chainType: d,
		user: s,
		accessToken: e,
		proxy: i,
		refreshSessionAndUser: a,
		privy: n,
		recoverEmbeddedWallet: o,
		setUser: f,
		idempotencyKey: p,
		additionalSigners: m
	});
}, ct = async ({ emitPrivyEvent: e, setModalData: t, openModal: n, chainType: r }) => new Promise(((i, a) => {
	t({ createWallet: {
		onSuccess: ({ user: t, account: n }) => {
			e("createWallet", "onSuccess", { wallet: n }), i({
				user: t,
				account: n
			});
		},
		onFailure: (t) => {
			e("createWallet", "onError", k.UNKNOWN_EMBEDDED_WALLET_ERROR), a(t);
		},
		callAuthOnSuccessOnClose: !1,
		shouldCreateEth: r === "ethereum",
		shouldCreateSol: r === "solana"
	} }), n("EmbeddedWalletOnAccountCreateScreen");
})), lt = () => {
	let e = T(), t = o(), { setModalData: n } = x(), { initializeWalletProxy: r, recoverEmbeddedWallet: i, setUser: a, openModal: s, refreshSessionAndUser: c, privy: l, client: u } = E();
	return { create: async ({ chainType: o, options: d, latestUser: f, idempotencyKey: p }) => {
		let m = f;
		if (m ||= await c(), !m) throw t("createWallet", "onError", k.MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
		return await (async ({ appConfig: e, getAccessToken: t, initializeWalletProxy: n, user: r, privy: i, emitPrivyEvent: a, recoverEmbeddedWallet: o, setModalData: s, openModal: c, setUser: l, options: u, timeoutDuration: d, refreshSessionAndUser: f, chainType: p, idempotencyKey: m, additionalSigners: h }) => {
			let [g, _] = await Promise.all([n(d), t()]);
			if (!_ || !r) throw a("createWallet", "onError", k.MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
			if (!g && e.customAuth?.enabled) throw a("createWallet", "onError", k.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
			if (h && e.embeddedWallets.mode !== "user-controlled-server-wallets-only") throw new O("Specifying additionalSigners is only supported for TEE execution and this app uses on-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
			if (u && "walletIndex" in u && typeof u.walletIndex == "number") {
				if (e.embeddedWallets.mode === "user-controlled-server-wallets-only") throw a("createWallet", "onError", k.INVALID_DATA), Error("Invalid input, use `createAdditional` instead of `walletIndex` to create additional wallets.");
				return st({
					accessToken: _,
					appConfig: e,
					privy: i,
					emitPrivyEvent: a,
					openModal: c,
					proxy: g,
					refreshSessionAndUser: f,
					recoverEmbeddedWallet: o,
					setModalData: s,
					user: r,
					walletIndex: u.walletIndex,
					chainType: p,
					setUser: l,
					additionalSigners: h
				});
			}
			let v = u && "createAdditional" in u && u.createAdditional, y = Ie(r, { chainType: p });
			if (y[0] && !v) throw a("createWallet", "onError", k.EMBEDDED_WALLET_ALREADY_EXISTS), Error("User already has an embedded wallet.");
			return st({
				accessToken: _,
				appConfig: e,
				privy: i,
				emitPrivyEvent: a,
				openModal: c,
				proxy: g,
				recoverEmbeddedWallet: o,
				setModalData: s,
				user: r,
				walletIndex: (ot(y)?.walletIndex ?? -1) + 1,
				chainType: p,
				refreshSessionAndUser: f,
				setUser: l,
				idempotencyKey: m,
				additionalSigners: h
			});
		})({
			appConfig: e,
			privy: l,
			getAccessToken: () => u.getAccessToken(),
			refreshSessionAndUser: c,
			initializeWalletProxy: r,
			user: m,
			emitPrivyEvent: t,
			recoverEmbeddedWallet: i,
			setModalData: n,
			openModal: s,
			setUser: a,
			options: d,
			timeoutDuration: b,
			chainType: o,
			idempotencyKey: p,
			additionalSigners: d?.signers
		});
	} };
};
function ut(e) {
	let { create: t } = lt();
	return m("createWallet", e), { createWallet: async (e) => {
		e && "target" in e && e && (e = void 0);
		let { account: n } = await t({
			chainType: "ethereum",
			options: e
		});
		return n;
	} };
}
var dt = (e) => e.embeddedWallets.mode === "user-controlled-server-wallets-only" ? "tee" : "on-device", ft = async ({ emitPrivyEvent: e, getAccessToken: t, initializeWalletProxy: n, refreshSessionAndUser: r, user: i, appConfig: a }, { chainType: o, additionalSigners: s }, c) => {
	if (!i) throw e("linkAccount", "onError", k.MUST_BE_AUTHENTICATED, { linkMethod: "siwe" }), new O("User must be authenticated before linking an account.");
	let l = dt(a);
	if (s && l === "on-device") throw new O("Specifying additionalSigners is only supported for TEE execution and this app uses on-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
	let [u, d] = await Promise.all([t(), n(15e3)]);
	if (!d || !u) throw e("linkAccount", "onError", k.MUST_BE_AUTHENTICATED, { linkMethod: "siwe" }), new O("User must be authenticated before linking an account.");
	let { address: f } = await c({
		proxy: d,
		accessToken: u,
		mode: l
	}), p = await r(), m = (o === "solana" ? re(p) : ie(p))?.find(((e) => e.address === f));
	if (!p || !m) throw e("createWallet", "onError", k.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to import wallet");
	return e("createWallet", "onSuccess", { wallet: m }), {
		user: p,
		wallet: m
	};
}, pt = (e, { privateKey: t, chainType: n, additionalSigners: r }) => (async (...e) => (await ft(...e)).wallet)(e, {
	chainType: n,
	additionalSigners: r
}, (({ proxy: e, accessToken: i, mode: a }) => e.importWallet({
	privateKey: t,
	accessToken: i,
	chainType: n,
	mode: a,
	additionalSigners: r
}))), mt = () => {
	let { user: e } = g(), { client: t, refreshSessionAndUser: n, initializeWalletProxy: r } = E(), i = o(), a = T();
	return { importWallet: (0, M.useCallback)(((o) => pt({
		getAccessToken: () => t.getAccessToken(),
		user: e,
		initializeWalletProxy: r,
		refreshSessionAndUser: n,
		emitPrivyEvent: i,
		appConfig: a
	}, {
		...o,
		chainType: "ethereum"
	})), [
		e,
		t,
		n,
		r,
		i,
		a
	]) };
}, N = () => {
	let e = (0, M.useContext)(te), t = Je(), n = Ye(), r = me(), i = pe(), a = qe(), { importWallet: o } = mt(), { exportWallet: s } = Me(), { createWallet: c } = ut(), { unlinkCrossAppAccount: l } = $e(), { unlink: u } = Fe(), { unlink: d } = et(), { unlink: f } = it(), { unlink: p } = tt(), { unlink: m } = at(), { unlink: h } = rt(), { unlink: g } = nt(), _ = (0, M.useCallback)(((e) => u({ address: e })), [u]), v = (0, M.useCallback)(((e) => d({ address: e })), [d]), y = (0, M.useCallback)(((e) => f({ phoneNumber: e })), [f]), b = (0, M.useCallback)(((e) => p({ fid: e })), [p]), x = (0, M.useCallback)(((e) => m({ telegramUserId: e })), [m]), S = (0, M.useCallback)(((e) => h({ credentialId: e })), [h]), C = (0, M.useCallback)(((e) => g(e)), [g]), ee = (0, M.useCallback)(((e) => g({
		provider: "google",
		subject: e
	})), [g]), w = (0, M.useCallback)(((e) => g({
		provider: "twitter",
		subject: e
	})), [g]), ne = (0, M.useCallback)(((e) => g({
		provider: "twitch",
		subject: e
	})), [g]), T = (0, M.useCallback)(((e) => g({
		provider: "discord",
		subject: e
	})), [g]), re = (0, M.useCallback)(((e) => g({
		provider: "github",
		subject: e
	})), [g]), ie = (0, M.useCallback)(((e) => g({
		provider: "spotify",
		subject: e
	})), [g]), ae = (0, M.useCallback)(((e) => g({
		provider: "instagram",
		subject: e
	})), [g]), E = (0, M.useCallback)(((e) => g({
		provider: "tiktok",
		subject: e
	})), [g]), oe = (0, M.useCallback)(((e) => g({
		provider: "line",
		subject: e
	})), [g]), D = (0, M.useCallback)(((e) => g({
		provider: "linkedin",
		subject: e
	})), [g]), se = (0, M.useCallback)(((e) => g({
		provider: "apple",
		subject: e
	})), [g]), { update: ce } = Ne(), { update: le } = Pe();
	return {
		...e,
		...a,
		signMessage: t,
		signTypedData: n,
		sendTransaction: r,
		signTransaction: i,
		importWallet: o,
		createWallet: c,
		exportWallet: s,
		unlinkCrossAppAccount: l,
		unlinkWallet: _,
		unlinkEmail: v,
		unlinkPhone: y,
		unlinkGoogle: ee,
		unlinkTwitter: w,
		unlinkTwitch: ne,
		unlinkDiscord: T,
		unlinkGithub: re,
		unlinkSpotify: ie,
		unlinkInstagram: ae,
		unlinkTiktok: E,
		unlinkLine: oe,
		unlinkLinkedIn: D,
		unlinkApple: se,
		unlinkFarcaster: b,
		unlinkTelegram: x,
		unlinkPasskey: S,
		unlinkOAuth: C,
		updateEmail: ce,
		updatePhone: le
	};
};
function P(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var ht = 0, F = "__private_" + ht++ + "__implementation";
function I(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var gt = 0;
function L(e) {
	return "__private_" + gt++ + "_" + e;
}
var R = /*#__PURE__*/ L("_address"), z = /*#__PURE__*/ L("_publicKey"), B = /*#__PURE__*/ L("_chains"), V = /*#__PURE__*/ L("_features"), H = /*#__PURE__*/ L("_label"), U = /*#__PURE__*/ L("_icon"), _t = class e {
	get address() {
		return I(this, R)[R];
	}
	get publicKey() {
		return I(this, z)[z].slice();
	}
	get chains() {
		return I(this, B)[B].slice();
	}
	get features() {
		return I(this, V)[V].slice();
	}
	get label() {
		return I(this, H)[H];
	}
	get icon() {
		return I(this, U)[U];
	}
	constructor({ address: t, publicKey: n, label: r, icon: i }) {
		Object.defineProperty(this, R, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, z, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, B, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, V, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, H, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, U, {
			writable: !0,
			value: void 0
		}), I(this, R)[R] = t, I(this, z)[z] = n, I(this, B)[B] = Be, I(this, H)[H] = r, I(this, U)[U] = i, I(this, V)[V] = [
			"solana:signAndSendTransaction",
			"solana:signTransaction",
			"solana:signMessage"
		], new.target === e && Object.freeze(this);
	}
};
function W(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var vt = 0;
function G(e) {
	return "__private_" + vt++ + "_" + e;
}
var K = /*#__PURE__*/ G("_listeners"), yt = /*#__PURE__*/ G("_version"), bt = /*#__PURE__*/ G("_name"), xt = /*#__PURE__*/ G("_icon"), q = /*#__PURE__*/ G("_injection"), St = /*#__PURE__*/ G("_isPrivyWallet"), J = /*#__PURE__*/ G("_accounts"), Y = /*#__PURE__*/ G("_on"), X = /*#__PURE__*/ G("_emit"), Ct = /*#__PURE__*/ G("_off"), Z = /*#__PURE__*/ G("_connected"), wt = /*#__PURE__*/ G("_connect"), Tt = /*#__PURE__*/ G("_disconnect"), Et = /*#__PURE__*/ G("_signMessage"), Dt = /*#__PURE__*/ G("_signAndSendTransaction"), Q = /*#__PURE__*/ G("_signTransaction");
function Ot(e, ...t) {
	W(this, K)[K][e]?.forEach(((e) => e.apply(null, t)));
}
function kt(e, t) {
	W(this, K)[K][e] = W(this, K)[K][e]?.filter(((e) => t !== e));
}
var $ = (...e) => {
	if (n === void 0) throw new O("Buffer is not defined.", void 0, k.BUFFER_NOT_DEFINED);
	return n.from(...e);
};
async function At(e) {
	let { getTransactionDecoder: t } = await import("./index.browser-BJg6vRkB.js").then((e) => e.n);
	try {
		return t().decode(e);
	} catch (t) {
		throw e[0] === 129 ? Error("Unable to decode V1 transaction. V1 transactions require @solana/kit v8 or later; check the version your app installs.", { cause: t }) : t;
	}
}
async function jt(e, t, n) {
	let { address: r, getTransactionEncoder: i } = await import("./index.browser-BJg6vRkB.js").then((e) => e.n), a = structuredClone(await At(e)), o = r(t);
	return o in a.signatures && (a.signatures[o] = n), new Uint8Array(i().encode(a));
}
async function Mt(e) {
	return new Uint8Array((await At(e)).messageBytes);
}
function Nt() {
	let { isHeadlessSigning: e, walletProxy: t, initializeWalletProxy: n, recoverEmbeddedWallet: r, openModal: i, privy: a, client: o } = E(), s = xe(), { user: c } = N(), { setModalData: l } = x(), { signWithUserSigner: u } = ke();
	return { signMessage: ({ message: d, address: f, options: p }) => new Promise((async (m, h) => {
		let g = D(c, f);
		if (g?.walletClientType !== "privy") return void h(new O("Wallet is not a Privy wallet", void 0, k.EMBEDDED_WALLET_NOT_FOUND));
		let { entropyId: _, entropyIdVerifier: y } = A(c, g), b = v(g), x = $(d).toString("base64");
		if (x.length < 1) return void h(new O("Message must be a non-empty string", void 0, k.INVALID_MESSAGE));
		let S = async () => {
			let e;
			if (!c) throw Error("User must be authenticated before signing with a Privy wallet");
			let i = await o.getAccessToken();
			if (!i) throw Error("User must be authenticated to use their embedded wallet.");
			let l = t ?? await n(15e3);
			if (!l) throw Error("Failed to initialize embedded wallet proxy.");
			if (!await r({ address: g.address })) throw Error("Unable to connect to wallet");
			if (b) {
				let t = await s(a, u, {
					chain_type: "solana",
					method: "signMessage",
					params: {
						message: x,
						encoding: "base64"
					},
					wallet_id: g.id
				});
				if (!t.data || !("signature" in t.data)) throw Error("Failed to sign message");
				e = t.data.signature;
			} else {
				let { response: t } = await l.rpc({
					accessToken: i,
					entropyId: _,
					entropyIdVerifier: y,
					chainType: "solana",
					hdWalletIndex: g.walletIndex ?? 0,
					requesterAppId: p?.uiOptions?.requesterAppId,
					request: {
						method: "signMessage",
						params: { message: x }
					}
				});
				e = t.data.signature;
			}
			return e;
		};
		if (e({ showWalletUIs: p?.uiOptions?.showWalletUIs })) try {
			let e = await S();
			m({ signature: new Uint8Array($(e, "base64")) });
		} catch (e) {
			h(e);
		}
		else l({
			signMessage: {
				method: "solana_signMessage",
				data: x,
				confirmAndSign: S,
				onSuccess: (e) => {
					m({ signature: new Uint8Array($(e, "base64")) });
				},
				onFailure: (e) => {
					h(e);
				},
				uiOptions: p?.uiOptions ?? {}
			},
			connectWallet: {
				recoveryMethod: g.recoveryMethod,
				connectingWalletAddress: g.address,
				entropyId: _,
				entropyIdVerifier: y,
				isUnifiedWallet: b,
				onCompleteNavigateTo: "SignRequestScreen",
				onFailure: (e) => {
					h(new O("Failed to connect to wallet", e, k.UNKNOWN_CONNECT_WALLET_ERROR));
				}
			}
		}), i("EmbeddedWalletConnectingScreen");
	})) };
}
function Pt() {
	let { isHeadlessSigning: e, openModal: t, privy: n } = E(), { setModalData: r } = x(), { signMessage: i } = Nt(), { signWithUserSigner: a } = ke(), o = xe(), { user: s } = N();
	return { signTransaction: async ({ transaction: c, options: l, chain: u = "solana:mainnet", address: d }) => {
		let f = D(s, d);
		if (f?.walletClientType !== "privy") throw new O("Wallet is not a Privy wallet", void 0, k.EMBEDDED_WALLET_NOT_FOUND);
		let p = v(f);
		async function m(e) {
			if (p) {
				let t = await o(n, a, {
					chain_type: "solana",
					method: "signTransaction",
					params: {
						transaction: h.base64.fromBytes(e),
						encoding: "base64"
					},
					wallet_id: f.id
				});
				if (t.data && "signed_transaction" in t.data && t.data.signed_transaction != null) return { signedTransaction: new Uint8Array(h.base64.toBytes(t.data.signed_transaction)) };
				throw Error("Failed to sign transaction");
			}
			let { signature: t } = await i({
				message: await Mt(e),
				address: d,
				options: {
					...l,
					uiOptions: {
						...l?.uiOptions,
						showWalletUIs: !1
					}
				}
			});
			return { signedTransaction: await jt(e, d, t) };
		}
		return e({ showWalletUIs: l?.uiOptions?.showWalletUIs }) ? m(c) : new Promise((async (e, n) => {
			let { entropyId: i, entropyIdVerifier: a } = A(s, f);
			function o(e) {
				return (t) => {
					n(t instanceof O ? t : new O("Failed to connect to wallet", t, e));
				};
			}
			let d = {
				account: f,
				transaction: new Uint8Array(c),
				chain: u,
				signOnly: !0,
				uiOptions: l?.uiOptions || {},
				onConfirm: m,
				onSuccess: e,
				onFailure: o(k.TRANSACTION_FAILURE)
			};
			r({
				connectWallet: {
					recoveryMethod: f.recoveryMethod,
					connectingWalletAddress: f.address,
					entropyId: i,
					entropyIdVerifier: a,
					isUnifiedWallet: p,
					onCompleteNavigateTo: "StandardSignAndSendTransactionScreen",
					onFailure: o(k.UNKNOWN_CONNECT_WALLET_ERROR)
				},
				standardSignAndSendTransaction: d
			}), t("EmbeddedWalletConnectingScreen");
		}));
	} };
}
var Ft = Symbol("default-solana-rpcs-plugin");
async function It({ rpcSubscriptions: e, signature: t, timeout: n }) {
	let r = new AbortController(), i = await e.signatureNotifications(t, { commitment: "confirmed" }).subscribe({ abortSignal: r.signal }), a = await Promise.race([new Promise(((e) => {
		setTimeout((() => {
			r.abort(), e(Error("Transaction confirmation timed out"));
		}), n);
	})), new Promise((async (e) => {
		for await (let t of i) {
			if (r.abort(), t.value.err) return e(Error("Transaction confirmation failed"));
			e(void 0);
		}
	}))]);
	if (a instanceof Error) throw a;
}
function Lt({ rpc: e, rpcSubscriptions: t, chain: n, blockExplorerUrl: r }) {
	return {
		rpc: e,
		rpcSubscriptions: t,
		chain: n,
		blockExplorerUrl: r,
		sendAndConfirmTransaction: function({ rpc: e, rpcSubscriptions: t }) {
			return async (n, r) => new Promise((async (i, a) => {
				try {
					let { getBase58Encoder: a } = await import("./index.browser-BJg6vRkB.js").then((e) => e.n), o = await e.sendTransaction($(n).toString("base64"), {
						preflightCommitment: "confirmed",
						encoding: "base64",
						skipPreflight: r?.skipPreflight ?? !1
					}).send();
					r?.skipConfirmation || await It({
						rpcSubscriptions: t,
						signature: o,
						timeout: 1e4
					}), i({ signature: new Uint8Array(a().encode(o)) });
				} catch (e) {
					a(e);
				}
			}));
		}({
			rpc: e,
			rpcSubscriptions: t
		})
	};
}
function Rt() {
	let e = T(), t = Ce(), n = (0, M.useMemo)((() => {
		let n = t(Ft)?.getDefaultRpcs({ appId: e.id });
		return Object.fromEntries([
			"solana:mainnet",
			"solana:devnet",
			"solana:testnet"
		].map(((t) => {
			let r = e.solanaRpcs[t] ?? n?.[t] ?? null;
			return [t, r ? Lt({
				chain: t,
				rpc: r.rpc,
				rpcSubscriptions: r.rpcSubscriptions,
				blockExplorerUrl: r.blockExplorerUrl ?? `https://explorer.solana.com?cluster=${t.replace("solana:", "")}`
			}) : null];
		})));
	}), [
		e.solanaRpcs,
		e.id,
		t
	]);
	return (0, M.useCallback)(((e) => {
		if (!n[e]) throw Error(`No RPC configuration found for chain ${e}`);
		return n[e];
	}), [n]);
}
function zt() {
	let e = T(), t = xe(), { isHeadlessSigning: n, openModal: r, privy: i } = E(), { setModalData: a } = x(), { signTransaction: o } = Pt(), s = Rt(), { user: c } = N(), { signWithUserSigner: l } = ke();
	return { signAndSendTransaction: async ({ transaction: u, address: d, chain: f = "solana:mainnet", options: p }) => {
		let m = D(c, d);
		if (m?.walletClientType !== "privy") throw new O("Wallet is not a Privy wallet", void 0, k.EMBEDDED_WALLET_NOT_FOUND);
		let h = v(m);
		async function g(e) {
			let n = p?.skipSimulation ? { "x-privy-skip-simulation": "true" } : void 0;
			if (p?.sponsor) return await (async (e) => {
				if (!h) throw new O("Sponsoring transactions is only supported for wallets on the TEE stack", k.INVALID_DATA);
				let r = await t(i, l, {
					chain_type: "solana",
					method: "signAndSendTransaction",
					sponsor: !0,
					params: {
						transaction: $(e).toString("base64"),
						encoding: "base64"
					},
					caip2: `solana:${(await s(f).rpc.getGenesisHash().send()).substring(0, 32)}`,
					wallet_id: m.id,
					optimistic_broadcast: p?.optimisticBroadcast ?? !1,
					headers: n
				});
				if (r.data && "hash" in r.data) return { signature: Oe.decode(r.data.hash) };
				throw Error("Failed to sign and send transaction");
			})(e);
			let { signedTransaction: r } = await o({
				transaction: e,
				address: d,
				chain: f,
				options: {
					...p,
					uiOptions: {
						...p?.uiOptions,
						showWalletUIs: !1
					}
				}
			}), { signature: a } = await s(f).sendAndConfirmTransaction(r, {
				skipPreflight: p?.skipSimulation,
				skipConfirmation: p?.optimisticBroadcast
			});
			return { signature: a };
		}
		return n({ showWalletUIs: p?.uiOptions?.showWalletUIs }) ? g(u) : new Promise((async (t, n) => {
			let i, o, { entropyId: s, entropyIdVerifier: l } = A(c, m);
			function _(e) {
				return (t) => {
					n(t instanceof O ? t : new O("Failed to connect to wallet", t, e));
				};
			}
			let v = {
				account: m,
				transaction: new Uint8Array(u),
				chain: f,
				signOnly: !1,
				uiOptions: p?.uiOptions || {},
				onConfirm: g,
				onSuccess: t,
				onFailure: _(k.TRANSACTION_FAILURE),
				isSponsored: !!p?.sponsor
			}, y = {
				recoveryMethod: m.recoveryMethod,
				connectingWalletAddress: m.address,
				entropyId: s,
				entropyIdVerifier: l,
				isUnifiedWallet: h,
				onCompleteNavigateTo: "StandardSignAndSendTransactionScreen",
				onFailure: _(k.UNKNOWN_CONNECT_WALLET_ERROR)
			};
			e.fundingConfig && (i = we({
				address: d,
				appConfig: e,
				methodScreen: "FundingMethodSelectionScreen",
				fundWalletConfig: {
					...p,
					asset: "native-currency",
					chain: f
				},
				externalSolanaFundingScreen: "FundSolWalletWithExternalSolanaWallet"
			}), o = {
				amount: e.fundingConfig.defaultRecommendedAmount,
				asset: "SOL",
				chain: f,
				destinationAddress: d,
				afterSuccessScreen: "StandardSignAndSendTransactionScreen",
				sourceWalletData: void 0
			}), a({
				connectWallet: y,
				standardSignAndSendTransaction: v,
				funding: i,
				solanaFundingData: o
			}), r("EmbeddedWalletConnectingScreen");
		}));
	} };
}
var Bt = new class extends d {
	setImplementation(e) {
		P(this, F)[F] = e;
	}
	async signMessage(e) {
		return P(this, F)[F].signMessage(e);
	}
	async signAndSendTransaction(e) {
		return P(this, F)[F].signAndSendTransaction(e);
	}
	async signTransaction(e) {
		return P(this, F)[F].signTransaction(e);
	}
	constructor(e) {
		super(), Object.defineProperty(this, F, {
			writable: !0,
			value: void 0
		}), P(this, F)[F] = e;
	}
}({
	signTransaction: C("signTransaction was not injected"),
	signAndSendTransaction: C("signAndSendTransaction was not injected"),
	signMessage: C("signMessage was not injected")
}), Vt = new class {
	get version() {
		return W(this, yt)[yt];
	}
	get name() {
		return W(this, bt)[bt];
	}
	get icon() {
		return W(this, xt)[xt];
	}
	get chains() {
		return Be.slice();
	}
	get features() {
		return {
			"standard:connect": {
				version: "1.0.0",
				connect: W(this, wt)[wt]
			},
			"standard:disconnect": {
				version: "1.0.0",
				disconnect: W(this, Tt)[Tt]
			},
			"standard:events": {
				version: "1.0.0",
				on: W(this, Y)[Y]
			},
			"solana:signAndSendTransaction": {
				version: "1.0.0",
				supportedTransactionVersions: [
					"legacy",
					0,
					1
				],
				signAndSendTransaction: W(this, Dt)[Dt]
			},
			"solana:signTransaction": {
				version: "1.0.0",
				supportedTransactionVersions: [
					"legacy",
					0,
					1
				],
				signTransaction: W(this, Q)[Q]
			},
			"solana:signMessage": {
				version: "1.0.0",
				signMessage: W(this, Et)[Et]
			},
			"privy:": { privy: {
				signMessage: W(this, q)[q].signMessage,
				signTransaction: W(this, q)[q].signTransaction,
				signAndSendTransaction: W(this, q)[q].signAndSendTransaction
			} }
		};
	}
	get accounts() {
		return W(this, J)[J].slice();
	}
	get isPrivyWallet() {
		return W(this, St)[St];
	}
	constructor({ name: e, icon: t, version: n, injection: r, wallets: i }) {
		Object.defineProperty(this, X, { value: Ot }), Object.defineProperty(this, Ct, { value: kt }), Object.defineProperty(this, K, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, yt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, bt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, xt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, q, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, St, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, J, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Y, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Z, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, wt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Tt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Et, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Dt, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Q, {
			writable: !0,
			value: void 0
		}), W(this, K)[K] = {}, W(this, Y)[Y] = (e, t) => (W(this, K)[K][e]?.push(t) || (W(this, K)[K][e] = [t]), () => W(this, Ct)[Ct](e, t)), W(this, Z)[Z] = (e) => {
			e != null && (W(this, J)[J] = e.map((({ address: e }) => new _t({
				address: e,
				publicKey: Oe.decode(e)
			})))), W(this, X)[X]("change", { accounts: this.accounts });
		}, W(this, wt)[wt] = async () => (W(this, X)[X]("change", { accounts: this.accounts }), { accounts: this.accounts }), W(this, Tt)[Tt] = async () => {
			W(this, X)[X]("change", { accounts: this.accounts });
		}, W(this, Et)[Et] = async (...e) => {
			let t = [];
			for (let { account: n, ...r } of e) {
				let { signature: e } = await W(this, q)[q].signMessage({
					...r,
					address: n.address
				});
				t.push({
					signedMessage: r.message,
					signature: e
				});
			}
			return t;
		}, W(this, Dt)[Dt] = async (...e) => {
			let t = [];
			for (let n of e) {
				let { signature: e } = await W(this, q)[q].signAndSendTransaction({
					...n,
					transaction: n.transaction,
					address: n.account.address,
					chain: n.chain || "solana:mainnet",
					options: n.options
				});
				t.push({ signature: e });
			}
			return t;
		}, W(this, Q)[Q] = async (...e) => {
			let t = [];
			for (let { transaction: n, account: r, options: i, chain: a } of e) {
				let { signedTransaction: e } = await W(this, q)[q].signTransaction({
					transaction: n,
					address: r.address,
					chain: a || "solana:mainnet",
					options: i
				});
				t.push({ signedTransaction: e });
			}
			return t;
		}, W(this, bt)[bt] = e, W(this, xt)[xt] = t, W(this, yt)[yt] = n, W(this, q)[q] = r, W(this, J)[J] = [], W(this, St)[St] = !0, r.on("accountChanged", W(this, Z)[Z], this), W(this, Z)[Z](i);
	}
}({
	name: "Privy",
	version: "1.0.0",
	icon: "data:image/png;base64,AAABAAEAFBQAAAAAIABlAQAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAUAAAAFAgGAAAAjYkdDQAAAAlwSFlzAAAOwwAADsMBx2+oZAAAAQVJREFUeJxiYMANZIC4E4ivAPFPIP4FxDeAuB+IlfDowwBMQFwJxF+B+D8O/AOI66Bq8QJGIF6ExyB0vAqImfEZmEeCYTDcgMswPiB+T4aB34FYApuBsWQYBsP52AycToGBK7EZuJECAw9jM3AVBQbuwWZgIwUGTsZmoDkFBnpiMxAEjpJh2FV8iVsbiD+TYBgoDVrgMgwGnID4HRGGgTKBGyHDYEAaiBdCSxh0g/5AU4Q8sYYhAzEgjoGmABBOgFo2eACowFABYn0oVgViAVINkQTiZUD8DIj/ATF6GILEXgLxCiCWIsZAbiAuBeKtQHwHiEHJ6C8UfwHie0C8E4jLoWpRAAAAAP//rcbhsQAAAAZJREFUAwBYFs3VKJ0cuQAAAABJRU5ErkJggg==",
	wallets: [],
	injection: Bt
});
function Ht() {
	let { client: e } = E(), { ready: t, wallet: n } = function() {
		let { ready: e } = ze(), { user: t } = N(), { signMessage: n } = Nt(), { signTransaction: r } = Pt(), { signAndSendTransaction: i } = zt(), a = (0, M.useMemo)((() => {
			let e = [..._(t).sort(((e, t) => (e.walletIndex ?? 0) - (t.walletIndex ?? 0)))], n = re(t);
			return n.length ? [...e, ...n] : e;
		}), [t]), o = (0, M.useMemo)((() => ({
			signMessage: async ({ message: e, address: t, options: r }) => await n({
				message: e,
				address: t,
				options: r
			}),
			signTransaction: async ({ transaction: e, address: t, chain: n, options: i }) => await r({
				transaction: e,
				address: t,
				chain: n,
				options: i
			}),
			async signAndSendTransaction({ transaction: e, address: t, chain: n, options: r }) {
				let { signature: a } = await i({
					transaction: e,
					address: t,
					chain: n,
					options: r
				});
				return { signature: a };
			}
		})), [
			n,
			r,
			i
		]);
		return (0, M.useEffect)((() => {
			Bt?.setImplementation(o);
		}), [o]), (0, M.useEffect)((() => {
			var t;
			!e || (t = Vt.accounts).length === a.length && t.every(((e, t) => e.address === a[t]?.address)) || Bt?.emit("accountChanged", a);
		}), [e, a]), {
			ready: e,
			wallet: Vt
		};
	}(), [r, i] = (0, M.useState)([]), [a, o] = (0, M.useState)([]);
	return (0, M.useEffect)((() => {
		let e = [n, ...r.filter(((e) => e.chainType === "solana" && !!e.wallet.features)).map(((e) => e.wallet))];
		o(e);
		let t = r.flatMap(((t) => {
			let n = () => o([...e]);
			return t.on("walletsUpdated", n), {
				connector: t,
				off: n
			};
		})), i = e.map(((t) => t.features["standard:events"]?.on("change", (() => {
			o([...e]);
		}))));
		return () => {
			i.forEach(((e) => e?.())), t.forEach((({ connector: e, off: t }) => e.off("walletsUpdated", t)));
		};
	}), [r]), (0, M.useEffect)((() => {
		i(e.connectors?.walletConnectors.filter(((e) => e.chainType === "solana")) ?? []);
		let t = () => {
			i(e.connectors?.walletConnectors.filter(((e) => e.chainType === "solana")) ?? []);
		};
		return e.connectors?.on("connectorInitialized", t), () => {
			e.connectors?.off("connectorInitialized", t);
		};
	}), [t, e.connectors]), {
		ready: t,
		wallets: a
	};
}
function Ut() {
	let { ready: e, wallets: t } = Ht();
	return {
		ready: e,
		wallets: (0, M.useMemo)((() => t.flatMap(((e) => e.accounts.map(((t) => new a({
			wallet: e,
			account: t
		})))))), [t])
	};
}
export { Re as _, It as a, je as b, Mt as c, N as d, Ge as f, Ke as g, qe as h, rt as i, Je as l, Ye as m, Ut as n, Rt as o, Ve as p, lt as r, $e as s, $ as t, We as u, Le as v, Ae as x, ze as y };
