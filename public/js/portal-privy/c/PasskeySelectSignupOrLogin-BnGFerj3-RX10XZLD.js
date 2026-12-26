import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./fingerprint-pattern-DmOy5n-y.js";
import { b as n } from "./index-Dds9DavK-QXoOBD8r.js";
import { _ as r, st as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/PasskeySelectSignupOrLogin-BnGFerj3.mjs
var o = e(), s = ({ title: e = "Log in or create a new account?", subtitle: n = "Create a new account with a passkey or use a passkey to log in to an existing account.", onSignup: r, onLogin: i }) => /*#__PURE__*/ (0, o.jsx)(a, {
	title: e,
	subtitle: n,
	icon: t,
	primaryCta: {
		label: "Create new account",
		onClick: r
	},
	secondaryCta: {
		label: "Log in with a passkey",
		onClick: i
	},
	watermark: !0
}), c = { component: () => {
	let { enabled: e, token: t } = n(), { navigate: a, setModalData: c } = r(), { initSignupWithPasskey: l, initLoginWithPasskey: u } = i();
	/*#__PURE__*/ return (0, o.jsx)(s, {
		onSignup: async () => {
			e && !t ? (c({
				passkeyAuthModalData: { passkeySignupFlow: !0 },
				captchaModalData: {
					callback: (e) => l({
						captchaToken: e,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), a("CaptchaScreen")) : (await l({
				withPrivyUi: !0,
				captchaToken: t
			}), c({ passkeyAuthModalData: { passkeySignupFlow: !0 } }), a("PasskeyStatusScreen"));
		},
		onLogin: async () => {
			e && !t ? (c({
				passkeyAuthModalData: { passkeySignupFlow: !1 },
				captchaModalData: {
					callback: (e) => u({
						captchaToken: e,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), a("CaptchaScreen")) : (await u({
				withPrivyUi: !0,
				captchaToken: t
			}), c({ passkeyAuthModalData: { passkeySignupFlow: !1 } }), a("PasskeyStatusScreen"));
		}
	});
} };
export { c as PasskeySelectSignupOrLogin, c as default, s as PasskeySelectSignupOrLoginView };
