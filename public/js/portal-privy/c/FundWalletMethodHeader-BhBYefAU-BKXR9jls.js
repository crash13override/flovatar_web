import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as t } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as n } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
// node_modules/@privy-io/react-auth/dist/esm/FundWalletMethodHeader-BhBYefAU.mjs
var r = e();
function i({ title: e }) {
	let { currentScreen: i, navigateBack: a, navigate: o, data: s, setModalData: c } = t();
	/*#__PURE__*/ return (0, r.jsx)(n, {
		title: e,
		backFn: i === "ManualTransferScreen" ? a : i === s?.funding?.methodScreen ? s.funding.comingFromSendTransactionScreen ? () => o("SendTransactionScreen") : void 0 : s?.funding?.methodScreen ? () => {
			let e = s.funding;
			e.usingDefaultFundingMethod &&= !1, c({
				funding: e,
				solanaFundingData: s?.solanaFundingData
			}), o(e.methodScreen);
		} : void 0
	});
}
export { i as t };
