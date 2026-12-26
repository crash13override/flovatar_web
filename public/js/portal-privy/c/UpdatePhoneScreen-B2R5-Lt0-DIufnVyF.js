import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./PhoneIcon-DYpikT1f.js";
import { t as i } from "./ConnectPhoneForm-DNo3THGd-DBvErygm.js";
import { C as a, _ as o, st as s } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as c } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/UpdatePhoneScreen-B2R5-Lt0.mjs
var l = n(), u = /* @__PURE__ */ e(t(), 1), d = ({ title: e = "Update your phone number", subtitle: t = "Add the phone number you'd like to use going forward. We'll send you a confirmation code", onSubmit: n, isSubmitting: a = !1 }) => {
	let [o, s] = (0, u.useState)(null);
	/*#__PURE__*/ return (0, l.jsx)(c, {
		title: e,
		subtitle: t,
		icon: r,
		primaryCta: {
			label: a ? "Submitting" : "Update",
			onClick: async () => {
				o?.qualifiedPhoneNumber && await n(o);
			},
			disabled: !o?.isValid || a
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, l.jsx)(i, {
			onChange: (e) => {
				s(e);
			},
			onSubmit: async () => {},
			noIncludeSubmitButton: !0,
			hideRecent: !0
		})
	});
}, f = { component: () => {
	let { currentScreen: e, data: t, navigate: n, setModalData: r } = o(), { user: i } = a(), { initUpdatePhone: c } = s(), [f, p] = (0, u.useState)(!1);
	/*#__PURE__*/ return (0, l.jsx)(d, {
		onSubmit: async (a) => {
			p(!0);
			try {
				if (!i?.phone?.number) throw Error("User is required to have an phone number to update it.");
				await c(i?.phone?.number, a.qualifiedPhoneNumber), n("AwaitingPasswordlessCodeScreen");
			} catch (i) {
				r({ errorModalData: {
					error: i,
					previousScreen: t?.errorModalData?.previousScreen || e || "LinkPhoneScreen"
				} }), n("ErrorScreen");
			} finally {
				p(!1);
			}
		},
		isSubmitting: f
	});
} };
export { f as UpdatePhoneScreen, f as default, d as UpdatePhoneScreenView };
