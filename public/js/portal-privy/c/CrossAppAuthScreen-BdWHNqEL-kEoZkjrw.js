import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { P as r, _ as i, k as a, st as o } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { S as s } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { i as c, s as l, u } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { i as d } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { t as f } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { t as p } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/CrossAppAuthScreen-BdWHNqEL.mjs
var m = n(), h = /* @__PURE__ */ e(t(), 1), g = ({ providerApp: e, success: t, error: n, onClose: r }) => {
	let { title: i, subtitle: a } = (0, h.useMemo)((() => t ? {
		title: `Successfully connected with ${e.name}`,
		subtitle: "You're good to go!"
	} : n ? {
		title: "Authentication failed",
		subtitle: n.message
	} : {
		title: `Connecting to ${e.name}`,
		subtitle: `Please check the pop-up from ${e.name} to continue`
	}), [
		t,
		n,
		e.name
	]);
	/*#__PURE__*/ return (0, m.jsx)(p, {
		title: i,
		subtitle: a,
		icon: e.logoUrl,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: t,
			fail: !!n
		},
		onBack: r,
		watermark: !0
	});
}, _ = {
	component: () => {
		let e = a(), { data: t, navigate: n, setModalData: p, onUserCloseViaDialogOrKeybindRef: _ } = i(), { crossAppAuthFlow: v, updateWallets: y, closePrivyModal: b, createAnalyticsEvent: x } = o(), { logout: S } = d(), [C, w] = (0, h.useState)({}), T = t?.crossAppAuth, E = new c(`There was an issue connecting your ${T?.name} account. Please try again.`), D = new s((async (e) => {
			if (T?.popup) try {
				let t = await v({
					appId: e,
					popup: T.popup,
					action: T.action,
					disableSignup: T.disableSignup
				});
				w({ data: t });
			} catch (e) {
				if (e instanceof c) w({ error: e });
				else if (e instanceof u) {
					if (e.privyErrorCode === l.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return p({ accountTransfer: {
						nonce: e.data?.data?.nonce,
						account: e.data?.data?.subject,
						displayName: e.data?.data?.account?.displayName,
						linkMethod: `privy:${T.appId}`,
						embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress,
						oAuthUserInfo: e.data?.data?.otherUser?.oAuthUserInfo
					} }), void n("LinkConflictScreen");
					T.popup && T.popup.close(), w({ error: E });
				} else w({ error: E });
			}
			else w({ error: E });
		})), O = () => {
			C.data && (y(), T?.onSuccess(C.data), b({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), T?.onError(C.error ?? new c("User canceled flow")), b({
				shouldCallAuthOnSuccess: !1,
				isSuccess: !1
			});
		};
		return _.current = O, (0, h.useEffect)((() => {
			T?.appId?.length && D.execute(T.appId);
		}), [T?.appId]), (0, h.useEffect)((() => {
			if (!C.data) return;
			let t = C.data;
			if (e.legal.requireUsersAcceptTerms && !t.hasAcceptedTerms) {
				let e = setTimeout((() => {
					n("AffirmativeConsentScreen");
				}), r);
				return () => clearTimeout(e);
			}
			if (f(t, e.embeddedWallets)) {
				let e = setTimeout((() => {
					p({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), x({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									provider: `privy:${T?.appId}`,
									screen: "CrossAppAuthScreen"
								}
							}), S();
						},
						callAuthOnSuccessOnClose: !0
					} }), n("EmbeddedWalletOnAccountCreateScreen");
				}), r);
				return () => clearTimeout(e);
			}
			let i = setTimeout(O, r);
			return () => clearTimeout(i);
		}), [C.data]), T?.appId ? /*#__PURE__*/ (0, m.jsx)(g, {
			providerApp: {
				id: T?.appId,
				logoUrl: T?.logoUrl,
				name: T?.name
			},
			success: !!C.data,
			error: C.error,
			onClose: O
		}) : (console.warn("Missing data for Screen"), null);
	},
	isShownBeforeReady: !0
};
export { _ as CrossAppAuthScreen, _ as default, g as CrossAppAuthScreenView };
