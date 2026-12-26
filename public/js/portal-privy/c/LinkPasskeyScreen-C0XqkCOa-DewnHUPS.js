import { o as e, r as t } from "./rolldown-runtime-Dio7Ijwn.js";
import { n, t as r } from "./jsx-runtime-DGf0nAQJ.js";
import { t as i } from "./circle-check-big-CjUiyx6k.js";
import { t as a } from "./fingerprint-pattern-DmOy5n-y.js";
import { t as o } from "./createLucideIcon-ywsPumye.js";
import { c as s, r as c, s as l } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { n as u, t as d } from "./TodoList-DnyULl18-CPauCvJ9.js";
import { f, s as p } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { C as m, _ as h, st as g } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as _ } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { t as v } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var y = o("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]), b = /* @__PURE__ */ t({
	DoubleIconWrapper: () => j,
	LinkButton: () => N,
	LinkPasskeyScreen: () => A,
	LinkPasskeyView: () => C,
	default: () => A
}), x = r(), S = /* @__PURE__ */ e(n(), 1), C = ({ passkeys: e, name: t, isLoading: n, errorReason: r, success: o, expanded: s, onLinkPasskey: c, onUnlinkPasskey: l, onExpand: u, onBack: d, onClose: f }) => o ? /*#__PURE__*/ (0, x.jsx)(v, {
	title: "Passkeys updated",
	icon: i,
	iconVariant: "success",
	primaryCta: {
		label: "Done",
		onClick: f
	},
	onClose: f,
	watermark: !0
}) : s ? /*#__PURE__*/ (0, x.jsx)(v, {
	icon: a,
	title: "Your passkeys",
	onBack: d,
	onClose: f,
	watermark: !0,
	children: /*#__PURE__*/ (0, x.jsx)(O, {
		passkeys: e,
		expanded: s,
		onUnlink: l,
		onExpand: u
	})
}) : /*#__PURE__*/ (0, x.jsxs)(v, {
	icon: a,
	title: "Set up passkey verification",
	subtitle: "Verify with passkey",
	primaryCta: {
		label: "Add new passkey",
		onClick: c,
		loading: n
	},
	onClose: f,
	watermark: !0,
	helpText: r || void 0,
	children: [e.length === 0 ? /*#__PURE__*/ (0, x.jsx)(k, {}) : /*#__PURE__*/ (0, x.jsx)(w, { children: /*#__PURE__*/ (0, x.jsx)(O, {
		passkeys: e,
		expanded: s,
		onUnlink: l,
		onExpand: u
	}) }), t ? /*#__PURE__*/ (0, x.jsxs)(T, { children: [/*#__PURE__*/ (0, x.jsx)(E, { children: "New Passkey Name" }), /*#__PURE__*/ (0, x.jsx)(D, { children: t })] }) : null]
}), w = l.div`
  margin-bottom: 0.75rem;
`, T = l.div`
  margin-top: 0.25rem;
`, E = l.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`, D = l.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`, O = ({ passkeys: e, expanded: t, onUnlink: n, onExpand: r }) => {
	let [i, a] = (0, S.useState)([]), o = t ? e.length : 2;
	/*#__PURE__*/ return (0, x.jsxs)("div", { children: [/*#__PURE__*/ (0, x.jsx)(F, { children: "Your passkeys" }), /*#__PURE__*/ (0, x.jsxs)(P, { children: [e.slice(0, o).map(((e) => {
		/*#__PURE__*/ return (0, x.jsxs)(R, { children: [/*#__PURE__*/ (0, x.jsxs)("div", { children: [/*#__PURE__*/ (0, x.jsx)(I, { children: (t = e, t.authenticatorName ? t.createdWithBrowser ? `${t.authenticatorName} on ${t.createdWithBrowser}` : t.authenticatorName : t.createdWithBrowser ? t.createdWithOs ? `${t.createdWithBrowser} on ${t.createdWithOs}` : `${t.createdWithBrowser}` : "Unknown device") }), /*#__PURE__*/ (0, x.jsxs)(L, { children: [
			"Last used:",
			" ",
			(e.latestVerifiedAt ?? e.firstVerifiedAt)?.toLocaleString() ?? "N/A"
		] })] }), /*#__PURE__*/ (0, x.jsx)(B, {
			disabled: i.includes(e.credentialId),
			onClick: () => (async (e) => {
				a(((t) => t.concat([e]))), await n(e), a(((t) => t.filter(((t) => t !== e))));
			})(e.credentialId),
			children: i.includes(e.credentialId) ? /*#__PURE__*/ (0, x.jsx)(c, {}) : /*#__PURE__*/ (0, x.jsx)(y, { size: 16 })
		})] }, e.credentialId);
		var t;
	})), e.length > 2 && !t && /*#__PURE__*/ (0, x.jsx)(N, {
		onClick: r,
		children: "View all"
	})] })] });
}, k = () => /*#__PURE__*/ (0, x.jsxs)(d, {
	style: { color: "var(--privy-color-foreground)" },
	children: [
		/*#__PURE__*/ (0, x.jsx)(u, { children: "Verify with Touch ID, Face ID, PIN, or hardware key" }),
		/*#__PURE__*/ (0, x.jsx)(u, { children: "Takes seconds to set up and use" }),
		/*#__PURE__*/ (0, x.jsx)(u, { children: "Use your passkey to verify transactions and login to your account" })
	]
}), A = { component: () => {
	let { user: e } = m(), { unlink: t } = _(), { linkWithPasskey: n, closePrivyModal: r } = g(), { data: i } = h(), a = e?.linkedAccounts.filter(((e) => e.type === "passkey")), [o, s] = (0, S.useState)(!1), [c, l] = (0, S.useState)(""), [u, d] = (0, S.useState)(!1), [v, y] = (0, S.useState)(!1);
	/*#__PURE__*/ return (0, S.useEffect)((() => {
		a.length === 0 && y(!1);
	}), [a.length]), (0, x.jsx)(C, {
		passkeys: a,
		name: i?.passkeyAuthModalData?.name,
		isLoading: o,
		errorReason: c,
		success: u,
		expanded: v,
		onLinkPasskey: () => {
			s(!0), n({ name: i?.passkeyAuthModalData?.name }).then((() => d(!0))).catch(((e) => {
				if (e instanceof f) {
					if (e.privyErrorCode === p.CANNOT_LINK_MORE_OF_TYPE) return void l("Cannot link more passkeys to account.");
					if (e.privyErrorCode === p.PASSKEY_NOT_ALLOWED) return void l("Passkey request timed out or rejected by user.");
				}
				l("Unknown error occurred.");
			})).finally((() => {
				s(!1);
			}));
		},
		onUnlinkPasskey: async (e) => (s(!0), await t({ credentialId: e }).then((() => d(!0))).catch(((e) => {
			e instanceof f && e.privyErrorCode === p.MISSING_MFA_CREDENTIALS ? l("Cannot unlink a passkey enrolled in MFA") : l("Unknown error occurred.");
		})).finally((() => {
			s(!1);
		}))),
		onExpand: () => y(!0),
		onBack: () => y(!1),
		onClose: () => r()
	});
} }, j = l.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`, M = s`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`, N = l.button`
  ${M}
`, P = l.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0 0;
  flex-grow: 1;
  width: 100%;
`, F = l.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-start;
  width: 100%;
`, I = l.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`, L = l.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`, R = l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid var(--privy-color-border-default) !important;
  width: 100%;
  height: 5em;
`, z = s`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`, B = l.button`
  ${z}
`;
export { j as n, b as r, N as t };
