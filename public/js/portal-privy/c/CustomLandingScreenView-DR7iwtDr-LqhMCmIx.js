import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { r, s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { a, n as o, r as s, t as c } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { C as l, _ as u, k as d, q as f, st as p } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { k as m, p as h, x as g } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { A as _, b as v } from "./index-Dds9DavK-QXoOBD8r.js";
import { i as y, r as b, t as ee } from "./ConnectWalletView-B0q8r2aP-Bqz71Oe5.js";
import { _ as te, a as x, c as S, d as C, m as w, n as ne, o as T, r as re, s as E, t as D } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { s as O } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { t as k } from "./mail-Bijuz8wl.js";
import { t as A } from "./smartphone-Byi5pzc_.js";
import { t as j } from "./createLucideIcon-ywsPumye.js";
import { t as M } from "./ConnectEmailForm-BVMcdbBz-Bf59YvJq.js";
import { t as N } from "./Chip-CZKIKt9K-C8LfYxFE.js";
import { t as ie } from "./farcaster-DPlSjvF5-CYukjSZG.js";
import { R as P } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as F } from "./FingerPrintIcon-DDMrNUcp.js";
import { t as I } from "./Link-BdDilT2T-DMIr4JeY.js";
import { t as L } from "./ConnectPhoneForm-DNo3THGd-DBvErygm.js";
import { a as R, c as z, d as ae, i as oe, l as B, n as se, o as V, r as ce, s as H, t as U, u as le } from "./twitch-5IOe4sIQ-2aUiIusT.js";
import { t as W } from "./telegram-B-JqnkqZ-CLVbfMYb.js";
import { t as ue } from "./WalletOverflowButton-Bwpy09Yo-DzwS5_x6.js";
import { t as de } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var fe = j("circle-user", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}],
	["path", {
		d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662",
		key: "154egf"
	}]
]), G = n(), K = /* @__PURE__ */ e(t());
function q({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ K.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ K.createElement("title", { id: t }, e) : null, /*#__PURE__*/ K.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
	}));
}
var pe = /*#__PURE__*/ K.forwardRef(q), me = () => {
	let e = d(), t = e?.appearance?.logo, n = `${e?.name} logo`, r = {
		maxHeight: "90px",
		maxWidth: "180px"
	};
	return t ? typeof t == "string" ? /*#__PURE__*/ (0, G.jsx)("img", {
		src: t,
		alt: n,
		style: r
	}) : t.type === "svg" || t.type === "img" ? /*#__PURE__*/ K.cloneElement(t, {
		alt: n,
		style: r
	}) : (console.warn("`config.appearance.logo` must be a string, or an SVG / IMG element. Nothing will be rendered."), null) : null;
}, he = i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
  flex-grow: 1;
  justify-content: center;
`, J = ({ name: e, logoUrl: t, size: n = "38px" }) => typeof t == "string" ? /*#__PURE__*/ (0, G.jsx)("img", {
	src: t,
	alt: `${e ?? "Provider app"} logo`,
	style: {
		width: n,
		height: n,
		maxHeight: "90px",
		maxWidth: "180px",
		borderRadius: "8px"
	}
}) : /*#__PURE__*/ (0, G.jsx)("span", {}), ge = ({ appId: e }) => {
	let [t, n] = (0, K.useState)(void 0), { startCrossAppAuthFlow: i } = O(), { authenticated: a } = l(), { data: o } = u(), { client: s } = p();
	return (0, K.useEffect)((() => {
		(async () => {
			s && n(await s.getCrossAppProviderDetails(e));
		})();
	}), [s]), /*#__PURE__*/ (0, G.jsx)(w, {
		onClick: () => i({
			appId: e,
			action: a ? "link" : "login",
			disableSignup: o?.login?.disableSignup
		}),
		disabled: !t,
		children: t ? /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [/*#__PURE__*/ (0, G.jsx)(x, {
			$fullSize: !0,
			children: /*#__PURE__*/ (0, G.jsx)(J, {
				name: t.name,
				logoUrl: t.icon_url || void 0,
				size: "32px"
			})
		}), t.name] }) : /*#__PURE__*/ (0, G.jsx)(r, {})
	});
}, _e = ({ isEditable: e, setIsEditable: t, defaultValue: n }) => {
	let r = (0, K.useRef)(null);
	/*#__PURE__*/ return (0, G.jsxs)(G.Fragment, { children: [/*#__PURE__*/ (0, G.jsx)(S, {
		$if: !e,
		children: /*#__PURE__*/ (0, G.jsx)(M, {
			ref: r,
			defaultValue: n
		})
	}), /*#__PURE__*/ (0, G.jsx)(S, {
		$if: e,
		children: /*#__PURE__*/ (0, G.jsxs)(w, {
			onClick: () => {
				t(), setTimeout((() => {
					r.current?.focus();
				}), 0);
			},
			children: [/*#__PURE__*/ (0, G.jsx)(x, { children: /*#__PURE__*/ (0, G.jsx)(k, {}) }), "Continue with Email"]
		})
	})] });
}, ve = () => {
	let [e, t] = (0, K.useState)(!1), { currentScreen: n, navigate: i, setModalData: a, data: o } = u(), { enabled: s, token: c } = v(), { initLoginWithFarcaster: l } = p(), { accountType: d } = E();
	/*#__PURE__*/ return (0, G.jsxs)(w, {
		onClick: async () => {
			t(!0);
			try {
				s && !c ? (a({ captchaModalData: {
					callback: (e) => l(e, o?.login?.disableSignup),
					userIntentRequired: !0,
					onSuccessNavigateTo: "FarcasterConnectStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				} }), i("CaptchaScreen")) : (await l(c, o?.login?.disableSignup), i("FarcasterConnectStatusScreen"));
			} catch (e) {
				a({ errorModalData: {
					error: e,
					previousScreen: n || "LandingScreen"
				} }), i("ErrorScreen");
			} finally {
				t(!1);
			}
		},
		disabled: !1,
		children: [
			/*#__PURE__*/ (0, G.jsx)(ie, {
				width: 32,
				height: 32
			}),
			" Farcaster",
			e && /*#__PURE__*/ (0, G.jsx)(r, {}),
			d === "farcaster" && /*#__PURE__*/ (0, G.jsx)(Y, {
				color: "gray",
				children: "Recent"
			})
		]
	});
}, Y = i(N)`
  margin-left: auto;
`, ye = ({ ...e }) => /*#__PURE__*/ (0, G.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "25",
	height: "25",
	viewBox: "0 0 25 25",
	fill: "none",
	...e,
	children: [/*#__PURE__*/ (0, G.jsxs)("g", {
		clipPath: "url(#clip0_2856_1743)",
		children: [/*#__PURE__*/ (0, G.jsx)("path", {
			d: "M22.1673 8.24075V16.3642C22.1673 17.3256 21.3421 18.105 20.3241 18.105H17.0028M22.1673 8.24075C22.1673 7.27936 21.3421 6.5 20.3241 6.5H11.5302M22.1673 8.24075V8.42852C22.1673 9.03302 21.8352 9.59423 21.2901 9.91105L15.1463 13.4818C14.5539 13.8261 13.8067 13.8261 13.2143 13.4818L10.1621 11.5401",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /*#__PURE__*/ (0, G.jsx)("path", {
			d: "M3.12913 6.64816C0.508085 12.9507 3.49251 20.1847 9.79504 22.8057L11.5068 23.5176C12.4522 23.9108 13.7783 23.2222 14.1714 22.2768L14.6054 21.2333C14.7687 20.8406 14.6438 20.3871 14.3024 20.1334L11.2872 17.8927C10.9878 17.6702 10.5843 17.6488 10.2632 17.8384L9.11575 18.5156C8.78274 18.7121 8.3597 18.6844 8.07552 18.4221C5.94293 16.4542 4.77629 13.6264 4.90096 10.7273C4.91757 10.3409 5.19796 10.023 5.57269 9.92753L6.86381 9.59869C7.22522 9.50664 7.49627 9.20696 7.55169 8.83815L8.10986 5.12321C8.17306 4.70259 7.94188 4.29293 7.54915 4.1296L6.50564 3.69564C5.56026 3.30248 4.23416 3.99103 3.84101 4.9364L3.12913 6.64816Z",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	}), /*#__PURE__*/ (0, G.jsx)("defs", { children: /*#__PURE__*/ (0, G.jsx)("clipPath", {
		id: "clip0_2856_1743",
		children: /*#__PURE__*/ (0, G.jsx)("rect", {
			x: "0.5",
			y: "0.5",
			width: "24",
			height: "24",
			rx: "6",
			fill: "white"
		})
	}) })]
}), be = ({ chainType: e, withPadding: t }) => {
	let n = "";
	return n = e === "ethereum-only" || e === "ethereum-and-solana" ? "Rainbow, Phantom, or Coinbase Wallet" : "Phantom or Solflare", /*#__PURE__*/ (0, G.jsx)(T, {
		$withPadding: t,
		children: /*#__PURE__*/ (0, G.jsxs)(re, { children: [
			/*#__PURE__*/ (0, G.jsx)(o, { style: {
				color: "var(--privy-color-warn)",
				height: 48,
				width: 48
			} }),
			/*#__PURE__*/ (0, G.jsx)("h3", { children: "No wallets available" }),
			/*#__PURE__*/ (0, G.jsxs)("p", { children: [
				"Please download an external wallet provider, like ",
				n,
				"."
			] })
		] })
	}, "empty-wallet-state");
}, xe = () => {
	let { enabled: e, token: t } = v(), { navigate: n, setModalData: r, data: i } = u(), a = d(), { initLoginWithPasskey: o } = p(), s = () => {
		a.loginConfig.passkeysForSignupEnabled ? n("PasskeySelectSignupOrLogin") : (async () => {
			e && !t ? (r({
				passkeyAuthModalData: { passkeySignupFlow: !1 },
				captchaModalData: {
					callback: (e) => o({
						captchaToken: e,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), n("CaptchaScreen")) : (await o({
				withPrivyUi: !0,
				captchaToken: t
			}), r({ passkeyAuthModalData: { passkeySignupFlow: !1 } }), n("PasskeyStatusScreen"));
		})();
	};
	return (0, K.useMemo)((() => {
		let e = i?.login?.loginMethods;
		return e ? e.filter(((e) => e !== "passkey")).length : Object.entries(a.loginMethods).filter((([e, t]) => t)).filter((([e]) => e !== "passkey")).length;
	}), [a.loginMethods, i?.login]) === 0 ? /*#__PURE__*/ (0, G.jsxs)(w, {
		onClick: s,
		children: [/*#__PURE__*/ (0, G.jsx)(F, {}), " Continue with passkey"]
	}) : /*#__PURE__*/ (0, G.jsx)(I, {
		as: "button",
		onClick: s,
		size: "sm",
		variant: "navigation",
		style: {
			width: "100%",
			justifyContent: "center"
		},
		children: "I have a passkey"
	});
}, Se = ({ isEditable: e, setIsEditable: t, defaultValue: n }) => {
	let r = (0, K.useRef)(null), { authenticated: i } = l(), { navigate: a, setModalData: o, currentScreen: s, data: c } = u(), { initLoginWithSms: f } = p(), { enabled: m, token: h } = v(), { whatsAppEnabled: g } = d();
	/*#__PURE__*/ return (0, G.jsxs)(G.Fragment, { children: [/*#__PURE__*/ (0, G.jsx)(S, {
		$if: !e,
		children: /*#__PURE__*/ (0, G.jsx)(L, {
			ref: r,
			onSubmit: async function({ qualifiedPhoneNumber: e }) {
				if (!m || h || i) try {
					await f({
						phoneNumber: e,
						captchaToken: h,
						withPrivyUi: !0,
						disableSignup: c?.login?.disableSignup
					}), a("AwaitingPasswordlessCodeScreen");
				} catch (e) {
					o({ errorModalData: {
						error: e,
						previousScreen: s || "LandingScreen"
					} }), a("ErrorScreen");
				}
				else o({ captchaModalData: {
					callback: (t) => f({
						phoneNumber: e,
						captchaToken: t,
						withPrivyUi: !0,
						disableSignup: c?.login?.disableSignup
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
					onErrorNavigateTo: "ErrorScreen"
				} }), a("CaptchaScreen");
			},
			defaultValue: n
		})
	}), /*#__PURE__*/ (0, G.jsx)(S, {
		$if: e,
		children: /*#__PURE__*/ (0, G.jsxs)(w, {
			onClick: () => {
				t(), setTimeout((() => {
					r.current?.focus();
				}), 0);
			},
			children: [
				/*#__PURE__*/ (0, G.jsx)(x, { children: /*#__PURE__*/ (0, G.jsx)(A, {}) }),
				"Continue with ",
				g ? "WhatsApp" : "SMS"
			]
		})
	})] });
}, Ce = {
	apple: {
		logo: V,
		displayName: "Apple"
	},
	discord: {
		logo: oe,
		displayName: "Discord"
	},
	github: {
		logo: H,
		displayName: "GitHub"
	},
	google: {
		logo: le,
		displayName: "Google"
	},
	linkedin: {
		logo: z,
		displayName: "LinkedIn"
	},
	spotify: {
		logo: ae,
		displayName: "Spotify"
	},
	instagram: {
		logo: R,
		displayName: "Instagram"
	},
	telegram: {
		logo: W,
		displayName: "Telegram"
	},
	twitter: {
		logo: ce,
		displayName: "Twitter"
	},
	tiktok: {
		logo: B,
		displayName: "TikTok"
	},
	line: {
		logo: se,
		displayName: "LINE"
	},
	twitch: {
		logo: U,
		displayName: "Twitch"
	}
}, X = ({ provider: e }) => {
	let { enabled: t, token: n } = v(), { currentScreen: r, navigate: i, setModalData: a, data: o } = u(), [s, c] = (0, K.useState)(!1), l = d(), { initLoginWithOAuth: m } = p(), { accountType: h } = E(), g = (0, K.useMemo)((() => h && h !== "guest" && h !== "authorization_key" && h !== "cross_app" ? _(h) : null), [h]), { displayName: y, logo: b } = (0, K.useMemo)((() => {
		if (f(e)) {
			let t = l.customOAuthProviders.find(((t) => t.provider === e)), n = t.provider_icon_url, r = t.provider_display_name;
			return {
				displayName: r,
				logo: ({ style: e }) => /*#__PURE__*/ (0, G.jsx)("img", {
					alt: `${r} logo`,
					src: n,
					style: e
				})
			};
		}
		return Ce[e];
	}), [e, l.customOAuthProviders]);
	/*#__PURE__*/ return (0, G.jsxs)(w, {
		onClick: () => {
			c(!0), setTimeout((() => {
				c(!1);
			}), 2e3), t && !n ? (a({ captchaModalData: {
				callback: (t) => m(e, t, o?.login?.disableSignup),
				userIntentRequired: !0,
				onSuccessNavigateTo: null,
				onErrorNavigateTo: "ErrorScreen"
			} }), i("CaptchaScreen")) : m(e, void 0, o?.login?.disableSignup).catch(((e) => {
				c(!1), a({ errorModalData: {
					error: e,
					previousScreen: r || "LandingScreen"
				} }), i("ErrorScreen");
			}));
		},
		disabled: s,
		children: [
			/*#__PURE__*/ (0, G.jsx)(x, {
				$fullSize: !0,
				children: /*#__PURE__*/ (0, G.jsx)(b, { style: {
					width: "32px",
					height: "32px"
				} })
			}),
			y,
			g?.loginMethod === e && /*#__PURE__*/ (0, G.jsx)(we, {
				color: "gray",
				children: "Recent"
			})
		]
	});
}, we = i(N)`
  margin-left: auto;
`, Te = () => {
	let { enabled: e, token: t } = v(), { navigate: n, setModalData: r, data: i } = u(), [a, o] = (0, K.useState)(!1), { initLoginWithTelegram: s } = p(), { accountType: c } = E();
	async function l(e) {
		try {
			await s(e, i?.login?.disableSignup), r({ telegramAuthModalData: { seamlessAuth: !1 } }), n("TelegramAuthScreen");
		} catch (e) {
			console.error(e), o(!1);
		}
	}
	/*#__PURE__*/ return (0, G.jsxs)(w, {
		onClick: async function() {
			if (o(!0), e && !t) return r({ captchaModalData: {
				callback: l,
				userIntentRequired: !0,
				onSuccessNavigateTo: null,
				onErrorNavigateTo: "ErrorScreen"
			} }), void n("CaptchaScreen");
			await l(t);
		},
		disabled: a,
		children: [
			/*#__PURE__*/ (0, G.jsx)(W, {
				width: 32,
				height: 32
			}),
			"Telegram",
			c === "telegram" && /*#__PURE__*/ (0, G.jsx)(Ee, {
				color: "gray",
				children: "Recent"
			})
		]
	});
}, Ee = i(N)`
  margin-left: auto;
`, De = ({ onClick: e, text: t, icon: n }) => /*#__PURE__*/ (0, G.jsxs)(w, {
	onClick: e,
	children: [/*#__PURE__*/ (0, G.jsx)(x, { children: n }), /*#__PURE__*/ (0, G.jsx)(D, { children: t })]
}), Oe = ({ connectOnly: e }) => {
	let { closePrivyModal: t } = p(), { data: n, setModalData: r, onUserCloseViaDialogOrKeybindRef: i, navigate: o } = u(), s = d(), c = n?.login, l = s.appearance.walletList, h = c?.walletChainType ?? s.appearance.walletChainType, { accountType: g, walletClientType: v, chainType: te } = E(), x = (0, K.useMemo)((() => g && g !== "guest" && g !== "authorization_key" && g !== "cross_app" ? _(g) : null), [g]), { email: S, sms: C, google: w, twitter: T, discord: re, github: D, spotify: O, instagram: k, tiktok: A, line: j, twitch: M, linkedin: N, apple: ie, wallet: F, farcaster: I, telegram: L } = (0, K.useMemo)((() => c?.loginMethods ? P(c.loginMethods, !0) : null), [c]) ?? s.loginMethods, { wallets: R } = b({
		enabled: m(F ? l : []),
		walletList: l,
		walletChainType: h
	}), z = s.customOAuthProviders, ae = s.crossAppProviders, { passkey: oe } = s.loginMethods, B = [
		S && "email",
		C && "sms",
		w && "google",
		T && "twitter",
		re && "discord",
		D && "github",
		O && "spotify",
		k && "instagram",
		A && "tiktok",
		j && "line",
		M && "twitch",
		N && "linkedin",
		ie && "apple",
		I && "farcaster",
		L && "telegram",
		...z.map(((e) => e.provider)),
		...ae
	].filter(((e) => !!e)), se = B.length > 0, V = (0, K.useMemo)((() => F && !se ? "web3-first" : F && s?.appearance.loginGroupPriority || "web2-first"), [
		F,
		se,
		s?.appearance.loginGroupPriority
	]), ce = s?.appearance.hideDirectWeb2Inputs, [H, U] = (0, K.useState)("default"), [le, W] = (0, K.useState)(Z({
		mostRecentlyUsedAccountType: g,
		smsAvailable: C,
		emailAvailable: S,
		prefilledType: c?.prefill?.type
	}));
	(0, K.useEffect)((() => {
		W(Z({
			mostRecentlyUsedAccountType: g,
			smsAvailable: C,
			emailAvailable: S,
			prefilledType: c?.prefill?.type
		}));
	}), [
		S,
		C,
		g
	]);
	let fe = () => {
		t({ shouldCallAuthOnSuccess: !0 }), setTimeout((() => {
			U("default");
		}), 150);
	};
	i.current = fe;
	let q = [];
	v && F ? q.push(v) : x?.loginMethod && B.includes(x.loginMethod) && q.push(x.loginMethod);
	let pe = (t) => {
		if (t === "email") /*#__PURE__*/ return (0, G.jsx)(_e, {
			isEditable: le === "email",
			setIsEditable: () => {
				W("email");
			},
			defaultValue: c?.prefill?.type === "email" ? c.prefill.value : void 0
		}, t);
		if (t === "sms") /*#__PURE__*/ return (0, G.jsx)(Se, {
			isEditable: le === "sms",
			setIsEditable: () => {
				W("sms");
			},
			defaultValue: c?.prefill?.type === "phone" ? c.prefill.value : void 0
		}, t);
		if (t === "apple") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "apple" }, t);
		if (t === "discord") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "discord" }, t);
		if (t === "farcaster") /*#__PURE__*/ return (0, G.jsx)(ve, {}, t);
		if (t === "github") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "github" }, t);
		if (t === "google") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "google" }, t);
		if (t === "linkedin") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "linkedin" }, t);
		if (t === "tiktok") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "tiktok" }, t);
		if (t === "line") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "line" }, t);
		if (t === "twitch") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "twitch" }, t);
		if (t === "spotify") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "spotify" }, t);
		if (t === "instagram") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "instagram" }, t);
		if (t === "twitter") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "twitter" }, t);
		if (t === "telegram") return s.loginConfig.telegramHasHmacCredentials ? /*#__PURE__*/ (0, G.jsx)(Te, {}, t) : /*#__PURE__*/ (0, G.jsx)(X, { provider: "telegram" }, t);
		if (f(t)) /*#__PURE__*/ return (0, G.jsx)(X, { provider: t }, t);
		if (t.startsWith("privy:")) {
			let e = t.split(":")[1];
			if (!e) throw Error("Invalid cross-app provider format. App ID missing.");
			/*#__PURE__*/ return (0, G.jsx)(ge, { appId: e }, t);
		}
		let n = R.findIndex((({ id: e }) => e === ee.normalize(t))), i = te === "solana" ? "solana-only" : "ethereum-only";
		/*#__PURE__*/ return (0, G.jsx)(y, {
			recent: !0,
			index: n,
			data: {
				wallets: R,
				walletChainType: i,
				handleWalletClick(t) {
					r(((e) => ({
						...e,
						externalConnectWallet: {
							walletList: l,
							walletChainType: i,
							preSelectedWalletId: t.id
						}
					}))), o(e ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
				}
			}
		});
	}, he = R.filter(((e) => e.id !== ee.normalize(v || ""))), J = he.map(((t, n) => /*#__PURE__*/ (0, G.jsx)(y, {
		index: n,
		data: {
			walletChainType: h,
			wallets: he,
			handleWalletClick(t) {
				r(((e) => ({
					...e,
					externalConnectWallet: {
						walletList: l,
						walletChainType: h,
						preSelectedWalletId: t.id
					}
				}))), o(e ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
			}
		}
	}, t.id))), Y = B.filter(((e) => e !== x?.loginMethod)).flatMap(pe), ye = q.flatMap(pe);
	V === "web3-first" && H === "default" ? J.unshift(...ye) : V === "web2-first" && Y.unshift(...ye);
	let Ce = H === "web2-overflow" ? () => U("default") : void 0, we = B.filter(((e) => e !== "email" && e !== "sms")), Ee = je({
		priority: V,
		email: S,
		sms: C,
		social: we
	}), Oe = Me({
		priority: V,
		email: S,
		sms: C,
		social: we
	}), Q = /*#__PURE__*/ (0, G.jsx)(ue, {
		text: Ne({ priority: V }),
		onClick: () => {
			r({
				...n,
				externalConnectWallet: { walletChainType: c?.walletChainType ?? s.appearance.walletChainType }
			}), o(e ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
		}
	}), Pe = /*#__PURE__*/ (0, G.jsx)(De, {
		text: Ee,
		icon: Oe,
		onClick: () => U("web2-overflow")
	}), Fe = +!ce, Ie = F && J.length > 0, Le = Y.length === 0 && F && J.length === 0, $ = 5 - !!Ie, Re = H === "default" && s?.appearance.logo, ze = H === "default" && s.appearance.loginMessage;
	/*#__PURE__*/ return (0, G.jsxs)(de, {
		title: s.appearance.landingHeader,
		icon: Re ? /*#__PURE__*/ (0, G.jsx)(me, {}) : void 0,
		iconVariant: Re ? "logo" : void 0,
		onClose: fe,
		showClose: !0,
		onBack: Ce,
		showBack: !!Ce,
		helpText: s || oe && H === "default" ? /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [oe && H === "default" && !s.globalDisablePasskeys && /*#__PURE__*/ (0, G.jsx)(xe, {}), s && /*#__PURE__*/ (0, G.jsx)(a, { app: s })] }) : void 0,
		watermark: !0,
		children: [ze && (typeof s.appearance.loginMessage == "string" ? /*#__PURE__*/ (0, G.jsx)(ke, { children: s.appearance.loginMessage }) : /*#__PURE__*/ (0, G.jsx)(Ae, { children: s.appearance.loginMessage })), /*#__PURE__*/ (0, G.jsx)(ne, {
			$colorScheme: s.appearance.palette.colorScheme,
			children: H === "default" && V === "web2-first" ? /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [
				Y.length > $ ? Y.slice(0, $ - 1) : Y,
				Y.length > $ && Pe,
				Ie && Q,
				Le && /*#__PURE__*/ (0, G.jsx)(be, { chainType: s.appearance.walletChainType })
			] }) : H === "default" && V === "web3-first" ? /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [
				F && /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [J.length > $ ? J.slice(0, $ - 1) : J, J.length > $ && Q] }),
				Y.length > Fe && Pe,
				Y.length === Fe && Y[0],
				Le && /*#__PURE__*/ (0, G.jsx)(be, { chainType: s.appearance.walletChainType })
			] }) : H === "web2-overflow" ? /*#__PURE__*/ (0, G.jsx)(G.Fragment, { children: V === "web3-first" ? Y : Y.slice(3) }) : null
		})]
	});
}, ke = i.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`, Ae = i.div`
  margin-bottom: 24px;
`, je = ({ priority: e, email: t, sms: n, social: r }) => e === "web2-first" ? "Other socials" : t && n && r.length > 0 || t && r.length > 0 ? "Log in with email or socials" : n && r.length > 0 ? "Log in with sms or socials" : t && n ? "Continue with email or sms" : t ? "Continue with email" : n ? "Continue with sms" : "Log in with a social account", Me = ({ priority: e, email: t, sms: n, social: r }) => e === "web2-first" || r.length > 0 ? /*#__PURE__*/ (0, G.jsx)(fe, {}) : t && n ? /*#__PURE__*/ (0, G.jsx)(ye, {}) : t ? /*#__PURE__*/ (0, G.jsx)(k, {}) : n ? /*#__PURE__*/ (0, G.jsx)(A, {}) : null, Ne = ({ priority: e }) => e === "web2-first" ? "Continue with a wallet" : "Other wallets", Z = ({ mostRecentlyUsedAccountType: e, smsAvailable: t, emailAvailable: n, prefilledType: r }) => n && (e === "email" && r !== "phone" || r === "email") || !t || e !== "phone" && r !== "phone" ? "email" : "sms", Q = ({ connectOnly: e }) => {
	let { closePrivyModal: t, connectors: n } = p(), { data: r, setModalData: i, onUserCloseViaDialogOrKeybindRef: o, navigate: l } = u(), f = d(), m = f.appearance.palette.colorScheme, { accountType: v, walletClientType: b } = E(), x = (0, K.useMemo)((() => v && v !== "guest" && v !== "authorization_key" && v !== "cross_app" ? _(v) : null), [v]), S = f.loginMethodsAndOrder?.primary ?? [], w = f.loginMethodsAndOrder?.overflow ?? [], T = (0, K.useMemo)((() => [...S, ...w]), [S, w]), re = f.loginMethods.passkey, D = r?.login, O = [];
	b && T.includes(b) ? O.push(b) : v && T.includes(x?.loginMethod) && O.push(x?.loginMethod);
	let [k, A] = (0, K.useState)("default"), [j, M] = (0, K.useState)(Z({
		mostRecentlyUsedAccountType: v,
		smsAvailable: T.includes("sms"),
		emailAvailable: T.includes("email"),
		prefilledType: D?.prefill?.type
	}));
	(0, K.useEffect)((() => {
		M(Z({
			mostRecentlyUsedAccountType: v,
			smsAvailable: T.includes("sms"),
			emailAvailable: T.includes("email"),
			prefilledType: D?.prefill?.type
		}));
	}), [T, v]), (0, K.useEffect)((() => {
		v === "phone" && M("sms");
		let e = T.indexOf("sms"), t = T.indexOf("email");
		e > -1 && e < t && M("sms");
	}), [
		v,
		S,
		w
	]);
	let N = () => {
		t({ shouldCallAuthOnSuccess: !0 }), setTimeout((() => {
			A("default");
		}), 150);
	};
	o.current = N;
	let { listings: ie } = g(), P = (t) => {
		if (t === "email") /*#__PURE__*/ return (0, G.jsx)(_e, {
			isEditable: j === "email",
			setIsEditable: () => {
				M("email");
			},
			defaultValue: D?.prefill?.type === "email" ? D.prefill.value : void 0
		}, t);
		if (t === "sms") /*#__PURE__*/ return (0, G.jsx)(Se, {
			isEditable: j === "sms",
			setIsEditable: () => {
				M("sms");
			},
			defaultValue: D?.prefill?.type === "phone" ? D.prefill.value : void 0
		}, t);
		if (t === "apple") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "apple" }, t);
		if (t === "discord") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "discord" }, t);
		if (t === "farcaster") /*#__PURE__*/ return (0, G.jsx)(ve, {}, t);
		if (t === "github") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "github" }, t);
		if (t === "google") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "google" }, t);
		if (t === "linkedin") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "linkedin" }, t);
		if (t === "spotify") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "spotify" }, t);
		if (t === "instagram") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "instagram" }, t);
		if (t === "tiktok") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "tiktok" }, t);
		if (t === "line") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "line" }, t);
		if (t === "twitch") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "twitch" }, t);
		if (t === "twitter") /*#__PURE__*/ return (0, G.jsx)(X, { provider: "twitter" }, t);
		if (t === "telegram") return f.loginConfig.telegramHasHmacCredentials ? /*#__PURE__*/ (0, G.jsx)(Te, {}, t) : /*#__PURE__*/ (0, G.jsx)(X, { provider: "telegram" }, t);
		if (t.startsWith("privy:")) /*#__PURE__*/ return (0, G.jsx)(ge, { appId: t.replace("privy:", "") }, t);
		let r = f.appearance.walletChainType, a = new ee(r, [t]).getWallets(n, ie);
		return a.wallets.map(((t, n) => /*#__PURE__*/ (0, G.jsx)(y, {
			index: n,
			data: {
				wallets: a.wallets,
				walletChainType: r,
				handleWalletClick(t) {
					i(((e) => ({
						...e,
						externalConnectWallet: {
							walletList: T,
							walletChainType: r,
							preSelectedWalletId: t.id
						}
					}))), l(e ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen");
				}
			}
		}, t.id + n)));
	}, F = O.flatMap(P), I = S.filter(((e) => e !== b && e !== x?.loginMethod)).flatMap(P), L = w.filter(((e) => e !== b && e !== x?.loginMethod)).flatMap(P), [R, z] = h([
		...F,
		...I,
		...L
	], Pe({
		primary: I.length + F.length,
		overflow: L.length
	}));
	/*#__PURE__*/ return (0, G.jsxs)(G.Fragment, { children: [
		/*#__PURE__*/ (0, G.jsx)(c, {
			title: f.appearance.landingHeader,
			onClose: N,
			backFn: k === "default" ? void 0 : () => {
				A("default");
			}
		}),
		k === "default" && /*#__PURE__*/ (0, G.jsx)(Fe, {}),
		k === "default" && (typeof f.appearance.loginMessage == "string" ? /*#__PURE__*/ (0, G.jsx)(te, { children: f.appearance.loginMessage }) : f.appearance.loginMessage),
		/*#__PURE__*/ (0, G.jsx)(C, {
			style: { overflow: "hidden" },
			children: /*#__PURE__*/ (0, G.jsxs)(ne, {
				$colorScheme: m,
				children: [
					k === "default" && /*#__PURE__*/ (0, G.jsxs)(G.Fragment, { children: [R, z.length > 0 && /*#__PURE__*/ (0, G.jsx)(De, {
						text: "More options",
						icon: /*#__PURE__*/ (0, G.jsx)(pe, {}),
						onClick: () => A("overflow")
					})] }),
					k === "overflow" && /*#__PURE__*/ (0, G.jsx)(G.Fragment, { children: z }),
					re && k === "default" && /*#__PURE__*/ (0, G.jsx)(xe, {})
				]
			})
		}),
		f && /*#__PURE__*/ (0, G.jsx)(a, { app: f }),
		/*#__PURE__*/ (0, G.jsx)(s, {})
	] });
}, Pe = ({ primary: e, overflow: t }) => e < 5 ? e : e === 5 && t === 0 ? 5 : 4, Fe = i(((e) => d()?.appearance.logo ? /*#__PURE__*/ (0, G.jsx)(he, {
	...e,
	children: /*#__PURE__*/ (0, G.jsx)(me, {})
}) : null))`
  margin-bottom: 16px;
`;
export { Oe as n, Q as t };
