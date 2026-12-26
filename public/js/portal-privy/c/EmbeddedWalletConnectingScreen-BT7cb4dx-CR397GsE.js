import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-x-Il1h_Fh_.js";
import { _ as i, d as a } from "./index-Dds9DavK-QXoOBD8r.js";
import { C as o, _ as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as l } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletConnectingScreen-BT7cb4dx.mjs
var u = n(), d = /* @__PURE__ */ e(t(), 1), f = ({ connectionFailed: e, onClose: t }) => /*#__PURE__*/ (0, u.jsx)(l, e ? {
	title: "Something went wrong",
	subtitle: "We're on it. Please try again later.",
	icon: r,
	iconVariant: "error",
	primaryCta: {
		label: "Close",
		onClick: t
	},
	watermark: !0
} : {
	title: "Connecting to your wallet",
	subtitle: "Please wait...",
	iconVariant: "loading",
	showClose: !0,
	onClose: t,
	watermark: !1
}), p = { component: () => {
	let { authenticated: e, user: t } = o(), { client: n, closePrivyModal: r, createAnalyticsEvent: l, walletProxy: p } = c(), { navigate: m, data: h, setModalData: g, onUserCloseViaDialogOrKeybindRef: _ } = s(), v = (0, d.useMemo)((() => Date.now()), []), [y, b] = (0, d.useState)(!1), { onCompleteNavigateTo: x, onFailure: S, shouldForceMFA: C, entropyId: w, entropyIdVerifier: T, recoveryMethod: E, connectingWalletAddress: D, isUnifiedWallet: O = !1 } = h?.connectWallet ?? {}, k = (e) => {
		y || (b(!0), S(typeof e == "string" ? Error(e) : e));
	};
	(0, d.useEffect)((() => {
		let t;
		return e ? p ? ((async () => {
			let e = await n.getAccessToken();
			if (!e) return k("User must be authenticated and have a Privy wallet before it can be connected");
			try {
				if (!O) {
					if (!w || !T) return k("For on-device first-class chain wallets, entropyId and entropyIdVerifier are required");
					await p.connect({
						accessToken: e,
						entropyId: w,
						entropyIdVerifier: T
					});
				}
				C && await p.verifyMfa({ accessToken: e });
				let n = (Date.now() - v) / 1e3;
				x === "EmbeddedWalletKeyExportScreen" && n < 1 ? t = setTimeout((() => {
					m(x, !1);
				}), 1e3 * (1 - n)) : m(x, !1);
			} catch (e) {
				if (i(e) && E === "privy") {
					let e = await n.getAccessToken();
					if (!e) return k("User must be authenticated and have a Privy wallet before it can be recovered");
					try {
						l({
							eventName: "embedded_wallet_pinless_recovery_started",
							payload: { walletAddress: D }
						}), (await p?.recover({
							accessToken: e,
							entropyId: w,
							entropyIdVerifier: T
						}))?.entropyId || k(Error("Unable to recover wallet")), x ? m(x) : r({ shouldCallAuthOnSuccess: !1 }), l({
							eventName: "embedded_wallet_recovery_completed",
							payload: { walletAddress: D }
						}), m(x);
					} catch {
						k("An error has occurred, please try again.");
					}
				} else i(e) && E !== "privy" && E !== "privy-v2" ? (g({
					...h,
					recoverWallet: {
						entropyId: w,
						entropyIdVerifier: T,
						onCompleteNavigateTo: x,
						onFailure: S
					},
					recoveryOAuthStatus: {
						provider: E,
						action: "recover",
						isInAccountCreateFlow: !1,
						shouldCreateEth: !1,
						shouldCreateSol: !1
					}
				}), m(a(E))) : k(e);
			}
		})(), () => clearTimeout(t)) : void 0 : k("User must be authenticated and have a Privy wallet before it can be connected");
	}), [
		e,
		t,
		p
	]);
	let A = () => {
		k("User exited before wallet could be connected"), r({ shouldCallAuthOnSuccess: !1 });
	};
	return _.current = A, /*#__PURE__*/ (0, u.jsx)(f, {
		connectionFailed: y,
		onClose: A
	});
} };
export { p as EmbeddedWalletConnectingScreen, p as default, f as EmbeddedWalletConnectingView };
