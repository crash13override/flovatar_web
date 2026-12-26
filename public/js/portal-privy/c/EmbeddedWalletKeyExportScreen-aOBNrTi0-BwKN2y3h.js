import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { s as r } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as i } from "./esm-B7a1VVg_.js";
import { t as a } from "./WarningBanner-ZZqCEtZK-CCAG8cM0.js";
import { t as o } from "./WalletInfoCard-B8sIBpRh-BzFlY4xd.js";
import { C as s, _ as c, k as l, st as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as d } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletKeyExportScreen-aOBNrTi0.mjs
var f = n(), p = /* @__PURE__ */ e(t(), 1), m = ({ address: e, hideWalletAddress: t, accessToken: n, appConfigTheme: r, onClose: i, exportButtonProps: s, onBack: c }) => /*#__PURE__*/ (0, f.jsx)(d, {
	title: "Export wallet",
	subtitle: /*#__PURE__*/ (0, f.jsxs)(f.Fragment, { children: [
		"Copy either your private key or seed phrase to export your wallet.",
		" ",
		/*#__PURE__*/ (0, f.jsx)("a", {
			href: "https://docs.privy.io/recipes/account-export-transfer",
			target: "blank",
			rel: "noopener noreferrer",
			children: "Learn more"
		})
	] }),
	onClose: i,
	onBack: c,
	showBack: !!c,
	watermark: !0,
	children: /*#__PURE__*/ (0, f.jsxs)(h, { children: [
		/*#__PURE__*/ (0, f.jsx)(a, {
			theme: r,
			children: "Never share your private key or seed phrase with anyone."
		}),
		!t && /*#__PURE__*/ (0, f.jsx)(o, {
			title: "Your wallet",
			address: e,
			showCopyButton: !0
		}),
		/*#__PURE__*/ (0, f.jsx)("div", {
			style: { width: "100%" },
			children: n && s && /*#__PURE__*/ (0, f.jsx)(_, {
				accessToken: n,
				dimensions: { height: "44px" },
				...s
			})
		})
	] })
}), h = r.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  text-align: left;
`;
function g({ chainType: e, imported: t, isUnifiedWallet: n }) {
	return !t && (n ? e === "ethereum" || e === "bitcoin-taproot" || e === "pearl" : e === "ethereum");
}
function _(e) {
	let [t, n] = (0, p.useState)(e.dimensions.width), [r, i] = (0, p.useState)(!1), [a, o] = (0, p.useState)(void 0), s = (0, p.useRef)(null);
	(0, p.useEffect)((() => {
		if (s.current && t === void 0) {
			let { width: e } = s.current.getBoundingClientRect();
			n(e);
		}
		let e = getComputedStyle(document.documentElement);
		o({
			background: e.getPropertyValue("--privy-color-background"),
			background2: e.getPropertyValue("--privy-color-background-2"),
			foreground3: e.getPropertyValue("--privy-color-foreground-3"),
			foregroundAccent: e.getPropertyValue("--privy-color-foreground-accent"),
			accent: e.getPropertyValue("--privy-color-accent"),
			accentDark: e.getPropertyValue("--privy-color-accent-dark"),
			success: e.getPropertyValue("--privy-color-success"),
			colorScheme: e.getPropertyValue("color-scheme")
		});
	}), []);
	let c = g({
		chainType: e.chainType,
		imported: e.imported,
		isUnifiedWallet: e.isUnifiedWallet
	});
	/*#__PURE__*/ return (0, f.jsx)("div", {
		ref: s,
		children: t && /*#__PURE__*/ (0, f.jsxs)(b, { children: [
			/*#__PURE__*/ (0, f.jsx)("iframe", {
				style: {
					position: "absolute",
					zIndex: 1,
					opacity: +!!r,
					transition: "opacity 50ms ease-in-out",
					pointerEvents: r ? "auto" : "none"
				},
				onLoad: () => setTimeout((() => i(!0)), 1500),
				width: t,
				height: e.dimensions.height,
				allow: "clipboard-write self *",
				src: y({
					origin: e.origin,
					appId: e.appId,
					appClientId: e.appClientId,
					walletId: e.walletId,
					entropyId: e.entropyId,
					entropyIdVerifier: e.entropyIdVerifier,
					hdWalletIndex: e.hdWalletIndex,
					chainType: e.chainType,
					accessToken: e.accessToken,
					clientAnalyticsId: e.clientAnalyticsId,
					width: t,
					palette: a,
					isUnifiedWallet: e.isUnifiedWallet,
					exportSeedPhrase: c
				})
			}),
			/*#__PURE__*/ (0, f.jsx)(x, { children: "Loading..." }),
			c && /*#__PURE__*/ (0, f.jsx)(x, { children: "Loading..." })
		] })
	});
}
var v = { component: () => {
	let [e, t] = (0, p.useState)(null), { authenticated: n, user: r } = s(), { closePrivyModal: i, createAnalyticsEvent: a, clientAnalyticsId: o, client: d } = u(), h = l(), { data: g, onUserCloseViaDialogOrKeybindRef: _ } = c(), { onFailure: v, onSuccess: y, origin: b, appId: x, appClientId: S, entropyId: C, entropyIdVerifier: w, walletId: T, hdWalletIndex: E, chainType: D, address: O, uiOptions: k, isUnifiedWallet: A, imported: j, showBackButton: M } = g.keyExport, N = (e) => {
		i({ shouldCallAuthOnSuccess: !1 }), v(typeof e == "string" ? Error(e) : e);
	}, P = () => {
		i({ shouldCallAuthOnSuccess: !1 }), y(), a({
			eventName: "embedded_wallet_key_export_completed",
			payload: { walletAddress: O }
		});
	};
	return (0, p.useEffect)((() => {
		if (!n) return N("User must be authenticated before exporting their wallet");
		d.getAccessToken().then(t).catch(N);
	}), [n, r]), _.current = P, /*#__PURE__*/ (0, f.jsx)(m, {
		address: O,
		hideWalletAddress: k?.hideWalletAddress,
		accessToken: e,
		appConfigTheme: h.appearance.palette.colorScheme,
		onClose: P,
		isLoading: !e,
		onBack: M ? P : void 0,
		exportButtonProps: e ? {
			origin: b,
			appId: x,
			appClientId: S,
			clientAnalyticsId: o,
			entropyId: C,
			entropyIdVerifier: w,
			walletId: T,
			hdWalletIndex: E,
			isUnifiedWallet: A,
			imported: j,
			chainType: D
		} : void 0
	});
} };
function y({ origin: e, appId: t, appClientId: n, walletId: r, entropyId: a, entropyIdVerifier: o, hdWalletIndex: s, chainType: c, accessToken: l, clientAnalyticsId: u, width: d, palette: f, isUnifiedWallet: p, exportSeedPhrase: m }) {
	return i({
		origin: e,
		path: `/apps/${t}/embedded-wallets/export`,
		query: p ? {
			v: "1-unified",
			wallet_id: r,
			chain_type: c,
			client_id: n,
			width: `${d}px`,
			caid: u,
			phrase_export: m,
			...f
		} : {
			v: "1",
			entropy_id: a,
			entropy_id_verifier: o,
			hd_wallet_index: s,
			chain_type: c,
			client_id: n,
			width: `${d}px`,
			caid: u,
			phrase_export: m,
			...f
		},
		hash: { token: l }
	});
}
var b = r.div`
  overflow: visible;
  position: relative;
  height: 44px;
  display: flex;
  gap: 12px;
`, x = r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 16px;
  font-weight: 500;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-foreground-3);
`;
export { v as EmbeddedWalletKeyExportScreen, v as default, m as EmbeddedWalletKeyExportView, y as constructWalletExportIframeUrl, g as supportsSeedPhraseExport };
