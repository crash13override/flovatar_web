import { r as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { t } from "./jsx-runtime-DGf0nAQJ.js";
import { t as n } from "./triangle-alert-B46hLiLk.js";
import { t as r } from "./createLucideIcon-ywsPumye.js";
import { t as i } from "./lock-Dj3kek_5.js";
import { s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { _ as o, k as s } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { b as c, h as l } from "./index-Dds9DavK-QXoOBD8r.js";
import { f as u, i as d, s as f, u as p } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { o as m } from "./reservoir-DPjsPZ0T-BoKa1n9t.js";
import { t as h } from "./safe-url-D7SRPu33-B86PXZR3.js";
import { t as g } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var _ = r("phone", [["path", {
	d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
	key: "9njp5v"
}]]), v = /* @__PURE__ */ e({
	ErrorScreen: () => x,
	ErrorScreenView: () => b,
	default: () => x
}), y = t(), b = ({ error: e, allowlistConfig: t, onRetry: r, onCaptchaReset: a, onBack: o }) => {
	let s = ((e, t) => {
		if (e instanceof m) return {
			title: "Transaction failed",
			detail: /*#__PURE__*/ (0, y.jsxs)(y.Fragment, { children: [/*#__PURE__*/ (0, y.jsx)("span", { children: e.message }), /*#__PURE__*/ (0, y.jsxs)("span", { children: [
				" ",
				"Check the",
				" ",
				/*#__PURE__*/ (0, y.jsx)(S, {
					href: e.relayLink,
					target: "_blank",
					children: "refund status"
				}),
				"."
			] })] }),
			ctaText: "Try again",
			icon: n
		};
		if (e instanceof d) switch (e.privyErrorCode) {
			case f.CLIENT_REQUEST_TIMEOUT: return {
				title: "Timed out",
				detail: e.message,
				ctaText: "Try again",
				icon: n
			};
			case f.INSUFFICIENT_BALANCE: return {
				title: "Insufficient balance",
				detail: e.message,
				ctaText: "Try again",
				icon: n
			};
			case f.TRANSACTION_FAILURE: return {
				title: "Transaction failure",
				detail: e.message,
				ctaText: "Try again",
				icon: n
			};
			default: return {
				title: "Something went wrong",
				detail: "Try again later",
				ctaText: "Try again",
				icon: n
			};
		}
		else {
			if (e instanceof l && e.type === "twilio_verification_failed") return {
				title: "Something went wrong",
				detail: e.message,
				ctaText: "Try again",
				icon: _
			};
			if (!(e instanceof u)) return e instanceof p && e.status && [400, 422].includes(e.status) ? {
				title: "Something went wrong",
				detail: e.message,
				ctaText: "Try again",
				icon: n
			} : {
				title: "Something went wrong",
				detail: "Try again later",
				ctaText: "Try again",
				icon: n
			};
			switch (e.privyErrorCode) {
				case f.INVALID_CAPTCHA: return {
					title: "Something went wrong",
					detail: "Please try again.",
					ctaText: "Try again",
					icon: n
				};
				case f.DISALLOWED_LOGIN_METHOD: return {
					title: "Not allowed",
					detail: e.message,
					ctaText: "Try another method",
					icon: n
				};
				case f.ALLOWLIST_REJECTED: return {
					title: t.errorTitle || "You don't have access to this app",
					detail: t.errorDetail || "Have you been invited?",
					ctaText: t.errorCtaText || "Try another account",
					icon: i
				};
				case f.CAPTCHA_FAILURE: return {
					title: "Something went wrong",
					detail: "You did not pass CAPTCHA. Please try again.",
					ctaText: "Try again",
					icon: null
				};
				case f.CAPTCHA_TIMEOUT: return {
					title: "Something went wrong",
					detail: "Something went wrong! Please try again later.",
					ctaText: "Try again",
					icon: null
				};
				case f.LINKED_TO_ANOTHER_USER: return {
					title: "Authentication failed",
					detail: "This account has already been linked to another user.",
					ctaText: "Try again",
					icon: n
				};
				case f.NOT_SUPPORTED: return {
					title: "This region is not supported",
					detail: "SMS authentication from this region is not available",
					ctaText: "Try another method",
					icon: n
				};
				case f.TOO_MANY_REQUESTS: return {
					title: "Request failed",
					detail: "Too many attempts.",
					ctaText: "Try again later",
					icon: n
				};
				default: return {
					title: "Something went wrong",
					detail: "Try again later",
					ctaText: "Try again",
					icon: n
				};
			}
		}
	})(e, t);
	/*#__PURE__*/ return (0, y.jsx)(g, {
		title: s.title,
		subtitle: s.detail,
		icon: s.icon,
		onBack: o,
		iconVariant: "error",
		primaryCta: {
			label: s.ctaText,
			onClick: () => {
				if (e instanceof u && (e.privyErrorCode === f.INVALID_CAPTCHA && a?.(), e.privyErrorCode === f.ALLOWLIST_REJECTED)) {
					let e = h(t.errorCtaLink);
					if (e) return void window.open(e, "_blank", "noopener,noreferrer");
				}
				r?.();
			},
			variant: "error"
		},
		watermark: !0
	});
}, x = { component: () => {
	let { navigate: e, data: t, lastScreen: n, currentScreen: r } = o(), i = s(), { reset: a } = c(), l = t?.errorModalData?.previousScreen || (n === r ? void 0 : n);
	/*#__PURE__*/ return (0, y.jsx)(b, {
		error: t?.errorModalData?.error || Error(),
		allowlistConfig: i.allowlistConfig,
		onRetry: () => {
			e(l || "LandingScreen", !1);
		},
		onCaptchaReset: a
	});
} }, S = a.a`
  color: var(--privy-color-accent) !important;
  font-weight: 600;
`;
export { b as n, v as t };
