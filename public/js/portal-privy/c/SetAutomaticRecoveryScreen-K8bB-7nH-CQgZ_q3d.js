import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./ExclamationTriangleIcon-D-jzI6b0.js";
import { t as i } from "./LockClosedIcon-DLj8tuQX.js";
import { C as a, P as o, _ as s, st as c, v as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { d as u, r as d, t as f } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { s as p } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as m } from "./Subtitle-CV-2yKE4-CKh1Pt0m.js";
import { t as h } from "./Title-BnzYV3Is-Dms0zHVF.js";
import { t as g } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
// node_modules/@privy-io/react-auth/dist/esm/SetAutomaticRecoveryScreen-K8bB-7nH.mjs
var _ = n(), v = /* @__PURE__ */ e(t(), 1), y = p.div`
  && {
    border-width: 4px;
  }

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  aspect-ratio: 1;
  border-style: solid;
  border-color: ${(e) => e.$color ?? "var(--privy-color-accent)"};
  border-radius: 50%;
`, b = { component: () => {
	let { user: e } = a(), { client: t, walletProxy: n, refreshSessionAndUser: p, closePrivyModal: b } = c(), x = s(), { entropyId: S, entropyIdVerifier: C } = x.data?.recoverWallet ?? {}, [w, T] = (0, v.useState)(!1), [E, D] = (0, v.useState)(null), [O, k] = (0, v.useState)(null);
	function A() {
		if (!w) {
			if (O) return x.data?.setWalletPassword?.onFailure(O), void b();
			if (!E) return x.data?.setWalletPassword?.onFailure(Error("User exited set recovery flow")), void b();
		}
	}
	/*#__PURE__*/ return x.onUserCloseViaDialogOrKeybindRef.current = A, (0, _.jsxs)(_.Fragment, O ? { children: [
		/*#__PURE__*/ (0, _.jsx)(f, { onClose: A }, "header"),
		/*#__PURE__*/ (0, _.jsx)(y, {
			$color: "var(--privy-color-error)",
			style: { alignSelf: "center" },
			children: /*#__PURE__*/ (0, _.jsx)(r, {
				height: 38,
				width: 38,
				stroke: "var(--privy-color-error)"
			})
		}),
		/*#__PURE__*/ (0, _.jsx)(h, {
			style: { marginTop: "0.5rem" },
			children: "Something went wrong"
		}),
		/*#__PURE__*/ (0, _.jsx)(g, { style: { minHeight: "2rem" } }),
		/*#__PURE__*/ (0, _.jsx)(u, {
			onClick: () => k(null),
			children: "Try again"
		}),
		/*#__PURE__*/ (0, _.jsx)(d, {})
	] } : { children: [
		/*#__PURE__*/ (0, _.jsx)(f, { onClose: A }, "header"),
		/*#__PURE__*/ (0, _.jsx)(i, { style: {
			width: "3rem",
			height: "3rem",
			alignSelf: "center"
		} }),
		/*#__PURE__*/ (0, _.jsx)(h, {
			style: { marginTop: "0.5rem" },
			children: "Automatically secure your account"
		}),
		/*#__PURE__*/ (0, _.jsx)(m, {
			style: { marginTop: "1rem" },
			children: "When you log into a new device, you’ll only need to authenticate to access your account. Never get logged out if you forget your password."
		}),
		/*#__PURE__*/ (0, _.jsx)(g, { style: { minHeight: "2rem" } }),
		/*#__PURE__*/ (0, _.jsx)(u, {
			loading: w,
			disabled: !(!w && !E),
			onClick: () => async function() {
				T(!0);
				try {
					let r = await t.getAccessToken(), i = l(e, S);
					if (!r || !n || !i) return;
					if (!(await n.setRecovery({
						accessToken: r,
						entropyId: S,
						entropyIdVerifier: C,
						existingRecoveryMethod: i.recoveryMethod,
						recoveryMethod: "privy"
					})).entropyId) throw Error("Unable to set recovery on wallet");
					let a = await p();
					if (!a) throw Error("Unable to set recovery on wallet");
					let s = l(a, i.address);
					if (!s) throw Error("Unabled to set recovery on wallet");
					D(!!a), setTimeout((() => {
						x.data?.setWalletPassword?.onSuccess(s), b();
					}), o);
				} catch (e) {
					k(e);
				} finally {
					T(!1);
				}
			}(),
			children: E ? "Success" : "Confirm"
		}),
		/*#__PURE__*/ (0, _.jsx)(d, {})
	] });
} };
export { b as SetAutomaticRecoveryScreen, b as default };
