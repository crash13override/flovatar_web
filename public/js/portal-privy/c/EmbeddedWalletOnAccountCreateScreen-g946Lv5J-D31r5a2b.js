import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-x-Il1h_Fh_.js";
import { T as i } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { C as a, _ as o, k as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { S as l, z as u } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { p as d } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { C as f, j as p, n as m, w as h, y as g } from "./index-Dds9DavK-QXoOBD8r.js";
import { t as _ } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletOnAccountCreateScreen-g946Lv5J.mjs
var v = n(), y = /* @__PURE__ */ e(t(), 1), b = ({ errorMessage: e, onClose: t }) => /*#__PURE__*/ (0, v.jsx)(_, e ? {
	title: "Something went wrong",
	subtitle: e,
	icon: r,
	iconVariant: "error",
	primaryCta: {
		label: "Close",
		onClick: t
	},
	watermark: !0
} : {
	title: "Creating your wallet",
	subtitle: "Please wait...",
	iconVariant: "loading",
	watermark: !1
}), x = { component: () => {
	let { setModalData: e, navigate: t, data: n, onUserCloseViaDialogOrKeybindRef: r } = o(), _ = s(), [x, S] = (0, y.useState)(""), { embeddedWallets: C } = s(), { authenticated: w, user: T } = a(), { closePrivyModal: E, walletProxy: D, client: O, initializeWalletProxy: k } = c(), { onSuccess: A, onFailure: j, callAuthOnSuccessOnClose: M, shouldCreateEth: N, shouldCreateSol: P } = n.createWallet, F = u(), I = T ? F(f)?.shouldCreateWallet({ user: T }) : void 0, L = !!T && p(T, _.embeddedWallets.ethereum.createOnLogin, I), R = !!T && h(T, _.embeddedWallets.solana.createOnLogin, I), z = _.embeddedWallets.mode === "legacy-embedded-wallets-only" && !0 === _?.embeddedWallets.requireUserOwnedRecoveryOnCreate, [B, V] = (0, y.useState)(null), { create: H } = m(), U = N ?? L, W = P ?? R, G = new l((async () => {
		let e = await O.getAccessToken(), n = D ?? await k(3e4);
		if (T && e) {
			if (!n) return void S("Failed to connect to your wallet. Please try again.");
			try {
				let e, r = await i(T.id, "ethereum"), a = await i(T.id, "solana");
				if (U && W) e = await H({
					chainType: "ethereum",
					walletIndex: 0,
					latestUser: T,
					idempotencyKey: r,
					proxy: n
				}), e = await H({
					chainType: "solana",
					walletIndex: 0,
					latestUser: e.user,
					idempotencyKey: a,
					proxy: n
				});
				else if (W) e = await H({
					chainType: "solana",
					walletIndex: 0,
					latestUser: T,
					idempotencyKey: a,
					proxy: n
				});
				else {
					if (!U) return void E({ shouldCallAuthOnSuccess: M });
					e = await H({
						chainType: "ethereum",
						walletIndex: 0,
						latestUser: T,
						idempotencyKey: r,
						proxy: n
					});
				}
				V(e), t("EmbeddedWalletCreatedScreen");
			} catch (e) {
				S(e.message);
			}
		}
	}));
	return (0, y.useEffect)((() => w && T ? z ? (e({
		...n,
		createWallet: {
			...n.createWallet,
			shouldCreateEth: U,
			shouldCreateSol: W
		},
		recoverySelection: {
			...n?.recoverySelection,
			isInAccountCreateFlow: !0,
			shouldCreateEth: U,
			shouldCreateSol: W
		}
	}), t(g({
		walletAction: "create",
		showAutomaticRecovery: !1,
		availableRecoveryMethods: C.userOwnedRecoveryOptions,
		legacySetWalletPasswordFlow: !1,
		isResettingPassword: !1
	}))) : void G.execute() : (t("LandingScreen"), void j(Error("User must be authenticated before creating a Privy wallet")))), [z, w]), r.current = () => null, (0, v.jsx)(b, {
		errorMessage: x || void 0,
		onClose: () => {
			B ? (A(B), E({ shouldCallAuthOnSuccess: M })) : (j(new d("User wallet creation failed")), E({ shouldCallAuthOnSuccess: !1 }));
		}
	});
} };
export { x as EmbeddedWalletOnAccountCreateScreen, x as default, b as EmbeddedWalletOnAccountCreateView };
