import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-check-big-CjUiyx6k.js";
import { t as i } from "./circle-x-Il1h_Fh_.js";
import { b as a, s as o } from "./index-Dds9DavK-QXoOBD8r.js";
import { _ as s } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as c } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/CaptchaScreen-C-H0TYrI.mjs
var l = n(), u = /* @__PURE__ */ e(t(), 1), d = ({ status: e, title: t, description: n, userIntentRequired: a, retriesRemaining: o, hasSelectedCta: s, onContinue: d, onRetry: f }) => {
	let p = (0, u.useMemo)((() => {
		switch (e) {
			case "loading":
			default: return;
			case "success": return a ? {
				label: s ? "Continuing..." : "Continue",
				onClick: d,
				disabled: s,
				loading: s
			} : void 0;
			case "error": return o > 0 ? {
				label: "Retry",
				onClick: f
			} : void 0;
		}
	}), [
		e,
		s,
		d,
		f
	]), m = (0, u.useMemo)((() => ({
		loading: "loading",
		ready: "subtle",
		disabled: "subtle",
		success: "success",
		error: "error"
	})[e] || "loading"), [e]);
	/*#__PURE__*/ return (0, l.jsx)(c, {
		icon: e === "loading" || e === "ready" ? void 0 : e === "success" ? r : i,
		iconVariant: m,
		title: t,
		subtitle: n,
		primaryCta: p,
		watermark: !0
	});
}, f = { component: () => {
	let { lastScreen: e, data: t, navigate: n, setModalData: r } = s(), { status: i, token: c, waitForResult: f, reset: p, execute: m, setError: h } = a(), g = (0, u.useRef)([]), _ = (e) => {
		g.current = [e, ...g.current];
	}, [v, y] = (0, u.useState)(!0);
	(0, u.useEffect)((() => (_(setTimeout(y, 1e3, !1)), () => {
		g.current.forEach(((e) => clearTimeout(e))), g.current = [];
	})), []);
	let [b, x] = (0, u.useState)(""), [S, C] = (0, u.useState)("Checking that you are a human..."), [w, T] = (0, u.useState)(!1), [E, D] = (0, u.useState)(3), O = t?.captchaModalData, k = async (t) => {
		try {
			await O?.callback(t), O?.onSuccessNavigateTo && n(O?.onSuccessNavigateTo, !1);
		} catch (t) {
			if (t instanceof o) return;
			r({ errorModalData: {
				error: t,
				previousScreen: e || "LandingScreen"
			} }), n(O?.onErrorNavigateTo || "ErrorScreen", !1);
		}
	};
	/*#__PURE__*/ return (0, u.useEffect)((() => {
		i === "success" ? _(setTimeout((async () => {
			try {
				let e = await f();
				if (!e || O?.userIntentRequired) return;
				k(e);
			} catch (e) {
				h(e instanceof o ? e.message : "Captcha failed");
			}
		}), 1e3)) : i === "ready" && _(setTimeout((() => {
			i === "ready" && m();
		}), 500));
	}), [i]), (0, u.useEffect)((() => {
		if (!v) switch (i) {
			case "success":
				x("Success!"), C("CAPTCHA passed successfully."), O?.userIntentRequired || setTimeout((() => {
					T(!0), k(c);
				}), 2e3);
				break;
			case "loading":
				x(""), C("Checking that you are a human...");
				break;
			case "error": x("Something went wrong"), C(E <= 0 ? "If you use an adblocker or VPN, try disabling and re-attempting." : "You did not pass CAPTCHA. Please try again.");
		}
	}), [
		i,
		v,
		w
	]), (0, l.jsx)(d, {
		status: i,
		title: b,
		description: S,
		userIntentRequired: O?.userIntentRequired,
		retriesRemaining: E,
		hasSelectedCta: w,
		onContinue: () => {
			T(!0), k(c);
		},
		onRetry: async () => {
			if (!(E <= 0)) {
				D(((e) => e - 1)), p(), m();
				try {
					let e = await f();
					if (!e || O?.userIntentRequired) return;
					k(e);
				} catch (e) {
					h(e instanceof o ? e.message : "Captcha failed");
				}
			}
		}
	});
} };
export { f as CaptchaScreen, f as default, d as CaptchaScreenView };
