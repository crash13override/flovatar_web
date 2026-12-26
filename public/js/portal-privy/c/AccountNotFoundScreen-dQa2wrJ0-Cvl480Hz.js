import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./createLucideIcon-ywsPumye.js";
import { _ as n, k as r, st as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var o = t("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), s = e(), c = ({ title: e = "Account not found", subtitle: t, appName: n = "this app", ctaText: r = "Try logging in again", onRetry: i }) => /*#__PURE__*/ (0, s.jsx)(a, {
	title: e,
	subtitle: t || `Please try logging in again or go to ${n} to create an account.`,
	icon: o,
	iconVariant: "warning",
	primaryCta: {
		label: r,
		onClick: i
	},
	watermark: !0
}), l = { component: () => {
	let { navigate: e, setModalData: t, data: a } = n(), o = r(), { getAuthMeta: l, client: u } = i();
	/*#__PURE__*/ return (0, s.jsx)(c, {
		appName: o?.name,
		onRetry: () => {
			let n = l();
			t({
				...a,
				login: {
					...a?.login,
					...n?.disableSignup ? { disableSignup: !0 } : {}
				}
			}), u?.authFlow && (u.authFlow = void 0), e("LandingScreen");
		}
	});
} };
export { l as AccountNotFoundScreen, l as default, c as AccountNotFoundScreenView };
