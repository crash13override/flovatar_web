import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./PhoneIcon-DYpikT1f.js";
import { t as i } from "./ConnectPhoneForm-DNo3THGd-DBvErygm.js";
import { _ as a, k as o, st as s } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as c } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/LinkPhoneScreen-BBdSAJXK.mjs
var l = n(), u = /* @__PURE__ */ e(t(), 1), d = ({ title: e = "Connect your phone", subtitle: t = "Add your number to your account", onSubmit: n, isSubmitting: a = !1 }) => {
	let [o, s] = (0, u.useState)(null), d = async () => {
		o?.qualifiedPhoneNumber && await n(o);
	};
	/*#__PURE__*/ return (0, l.jsx)(c, {
		title: e,
		subtitle: t,
		icon: r,
		primaryCta: {
			label: a ? "Submitting" : "Submit",
			onClick: d,
			disabled: !o?.isValid || a
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, l.jsx)(i, {
			onChange: (e) => {
				s(e);
			},
			onSubmit: d,
			noIncludeSubmitButton: !0,
			hideRecent: !0
		})
	});
}, f = { component: () => {
	let { currentScreen: e, data: t, navigate: n, setModalData: r } = a(), i = o(), { initLoginWithSms: c } = s(), [f, p] = (0, u.useState)(!1);
	/*#__PURE__*/ return (0, l.jsx)(d, {
		subtitle: `Add your number to your ${i?.name} account`,
		onSubmit: async (i) => {
			p(!0);
			try {
				await c({
					phoneNumber: i.qualifiedPhoneNumber,
					withPrivyUi: !0
				}), n("AwaitingPasswordlessCodeScreen");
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
export { f as LinkPhoneScreen, f as default, d as LinkPhoneScreenView };
