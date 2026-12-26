import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, _ as i, k as a, st as o } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { S as s } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { p as c } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { n as l } from "./index-Dds9DavK-QXoOBD8r.js";
import { n as u, t as d } from "./SetWalletPasswordForm-COPx0PKl-Dr9GRrCI.js";
// node_modules/@privy-io/react-auth/dist/esm/RecoveryPasswordCreateScreen-DYhaeXM9.mjs
var f = n(), p = /* @__PURE__ */ e(t(), 1), m = { component: () => {
	let { navigate: e, data: t, onUserCloseViaDialogOrKeybindRef: n } = i(), m = a(), [h, g] = (0, p.useState)(""), [_, v] = (0, p.useState)(!1), [y, b] = (0, p.useState)(), [x, S] = (0, p.useState)(null), { create: C } = l(), { authenticated: w, user: T } = r(), { closePrivyModal: E, isNewUserThisSession: D, initializeWalletProxy: O } = o(), { onSuccess: k, onFailure: A, callAuthOnSuccessOnClose: j, shouldCreateEth: M, shouldCreateSol: N } = t.createWallet, [P, F] = (0, p.useState)(null), I = new s((async () => {
		try {
			let t;
			if (M && N) t = await C({
				recoveryMethod: "user-passcode",
				recoveryPassword: y,
				chainType: "ethereum",
				walletIndex: 0,
				latestUser: T
			}), t = await C({
				chainType: "solana",
				walletIndex: 0,
				latestUser: t.user
			});
			else if (N) t = await C({
				recoveryMethod: "user-passcode",
				recoveryPassword: y,
				chainType: "solana",
				walletIndex: 0,
				latestUser: T
			});
			else {
				if (!M) throw Error("Invalid args to create wallet");
				t = await C({
					recoveryMethod: "user-passcode",
					recoveryPassword: y,
					chainType: "ethereum",
					walletIndex: 0,
					latestUser: T
				});
			}
			F(t), D ? e("EmbeddedWalletCreatedScreen") : (k(t), E({ shouldCallAuthOnSuccess: j }));
		} catch (e) {
			g(e.message);
		}
	}));
	/*#__PURE__*/ return (0, p.useEffect)((() => {
		x || O(3e4).then(((e) => S(e)));
	}), [x]), (0, p.useEffect)((() => {
		if (!w || !T) return e("LandingScreen"), void A(Error("User must be authenticated before creating a Privy wallet"));
	}), [w]), n.current = () => null, (0, f.jsx)(u, {
		config: { initiatedBy: "automatic" },
		appName: m?.name || "privy",
		loading: !x,
		buttonLoading: _,
		buttonHideAnimations: !P && _,
		isResettingPassword: !1,
		error: h,
		password: y || "",
		onClose: () => {
			P && P.account.recoveryMethod !== "user-passcode" ? (A(new c("User created a wallet but failed to set a password for it")), E({ shouldCallAuthOnSuccess: !1 })) : P ? (k(P), E({ shouldCallAuthOnSuccess: j })) : (A(new c("User wallet creation failed")), E({ shouldCallAuthOnSuccess: !1 }));
		},
		onPasswordChange: b,
		onPasswordGenerate: () => b(d()),
		onSubmit: async () => (v(!0), I.execute().then((() => new Promise(((e) => setTimeout(e, 250))))).finally((() => v(!1))))
	});
} };
export { m as EmbeddedWalletPasswordCreateScreen, m as default };
