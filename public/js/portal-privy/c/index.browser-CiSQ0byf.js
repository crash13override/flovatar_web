var e = 28e5, t = 2800001, n = 2800006, r = 2800007, i = 2800008, a = 2800009, o = 32300001, s = 3230004, c = 361e4, ee = 3610001, te = 5663e3, ne = 5663001, re = 5663004, ie = 5663005, ae = 5663006, oe = 5663007, se = 5663008, l = 5663016, u = 5663017, d = 5663021, f = 5663023, p = 5663024, m = 5663025, h = 5663026, g = 5663027, _ = 5663028, v = 5663030, y = 5663031, b = 5663032, x = 5663033, S = 5663034, C = 5663035, w = 8078e3, T = 8078001, E = 8078002, D = 8078004, O = 8078005, k = 8078006, A = 8078007, j = 8078011, M = 8078012, N = 8078013, P = 8078014, F = 8078017, I = 8078024, ce = 8078025, L = 8078028, R = 8078029, z = 8078030, B = 81e5, V = 8100002, H = 8100003, U = 819e4, W = 8190001, G = 8190002, le = 8190003, ue = 8190004, de = 8500004, fe = 8500007, pe = 99e5, me = 9900001, he = 9900004;
function K(e) {
	return Array.isArray(e) ? "%5B" + e.map(K).join("%2C%20") + "%5D" : typeof e == "bigint" ? `${e}n` : encodeURIComponent(String(e != null && Object.getPrototypeOf(e) === null ? { ...e } : e));
}
function ge([e, t]) {
	return `${e}=${K(t)}`;
}
function _e(e) {
	let t = Object.entries(e).map(ge).join("&");
	return btoa(t);
}
function ve(e, t = {}) {
	{
		let n = `Solana error #${e}; Decode this error by running \`npx @solana/errors decode -- ${e}`;
		return Object.keys(t).length && (n += ` '${_e(t)}'`), `${n}\``;
	}
}
function ye(e, t) {
	return e instanceof Error && e.name === "SolanaError" ? t === void 0 || e.context.__code === t : !1;
}
var q = class extends Error {
	cause = this.cause;
	context;
	constructor(...[e, t]) {
		let n, r;
		t && Object.entries(Object.getOwnPropertyDescriptors(t)).forEach(([t, i]) => {
			t === "cause" ? r = { cause: i.value } : (n === void 0 && (n = { __code: e }), Object.defineProperty(n, t, i));
		});
		let i = ve(e, n);
		super(i, r), this.context = Object.freeze(n === void 0 ? { __code: e } : n), this.name = "SolanaError";
	}
};
function J(...e) {
	"captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(...e);
}
function Y({ errorCodeBaseOffset: e, getErrorContext: t, orderedErrorNames: n, rpcEnumError: r }, i) {
	let a, o;
	typeof r == "string" ? a = r : (a = Object.keys(r)[0], o = r[a]);
	let s = e + n.indexOf(a), c = new q(s, t(s, a, o));
	return J(c, i), c;
}
var X = /* @__PURE__ */ "GenericError.InvalidArgument.InvalidInstructionData.InvalidAccountData.AccountDataTooSmall.InsufficientFunds.IncorrectProgramId.MissingRequiredSignature.AccountAlreadyInitialized.UninitializedAccount.UnbalancedInstruction.ModifiedProgramId.ExternalAccountLamportSpend.ExternalAccountDataModified.ReadonlyLamportChange.ReadonlyDataModified.DuplicateAccountIndex.ExecutableModified.RentEpochModified.NotEnoughAccountKeys.AccountDataSizeChanged.AccountNotExecutable.AccountBorrowFailed.AccountBorrowOutstanding.DuplicateAccountOutOfSync.Custom.InvalidError.ExecutableDataModified.ExecutableLamportChange.ExecutableAccountNotRentExempt.UnsupportedProgramId.CallDepth.MissingAccount.ReentrancyNotAllowed.MaxSeedLengthExceeded.InvalidSeeds.InvalidRealloc.ComputationalBudgetExceeded.PrivilegeEscalation.ProgramEnvironmentSetupFailure.ProgramFailedToComplete.ProgramFailedToCompile.Immutable.IncorrectAuthority.BorshIoError.AccountNotRentExempt.InvalidAccountOwner.ArithmeticOverflow.UnsupportedSysvar.IllegalOwner.MaxAccountsDataAllocationsExceeded.MaxAccountsExceeded.MaxInstructionTraceLengthExceeded.BuiltinProgramsMustConsumeComputeUnits".split(".");
function Z(e, t) {
	let n = Number(e);
	return Y({
		errorCodeBaseOffset: 4615001,
		getErrorContext(e, t, r) {
			return e === 4615e3 ? {
				errorName: t,
				index: n,
				...r === void 0 ? null : { instructionErrorContext: r }
			} : e === 4615026 ? {
				code: Number(r),
				index: n
			} : { index: n };
		},
		orderedErrorNames: X,
		rpcEnumError: t
	}, Z);
}
var be = /* @__PURE__ */ "AccountInUse.AccountLoadedTwice.AccountNotFound.ProgramAccountNotFound.InsufficientFundsForFee.InvalidAccountForFee.AlreadyProcessed.BlockhashNotFound.CallChainTooDeep.MissingSignatureForFee.InvalidAccountIndex.SignatureFailure.InvalidProgramForExecution.SanitizeFailure.ClusterMaintenance.AccountBorrowOutstanding.WouldExceedMaxBlockCostLimit.UnsupportedVersion.InvalidWritableAccount.WouldExceedMaxAccountCostLimit.WouldExceedAccountDataBlockLimit.TooManyAccountLocks.AddressLookupTableNotFound.InvalidAddressLookupTableOwner.InvalidAddressLookupTableData.InvalidAddressLookupTableIndex.InvalidRentPayingAccount.WouldExceedMaxVoteCostLimit.WouldExceedAccountDataTotalLimit.DuplicateInstruction.InsufficientFundsForRent.MaxLoadedAccountsDataSizeExceeded.InvalidLoadedAccountsDataSizeLimit.ResanitizationNeeded.ProgramExecutionTemporarilyRestricted.UnbalancedTransaction".split(".");
function Q(e) {
	return typeof e == "object" && "InstructionError" in e ? Z(...e.InstructionError) : Y({
		errorCodeBaseOffset: 7050001,
		getErrorContext(e, t, n) {
			if (e === 705e4) return {
				errorName: t,
				...n === void 0 ? null : { transactionErrorContext: n }
			};
			if (e === 7050030) return { index: Number(n) };
			if (e === 7050031 || e === 7050035) return { accountIndex: Number(n.account_index) };
		},
		orderedErrorNames: be,
		rpcEnumError: e
	}, Q);
}
function $(e) {
	let t;
	if (xe(e)) {
		let { code: n, data: r, message: i } = e, a = Number(n);
		if (a === -32002) {
			let { err: e, ...n } = r, i = e ? { cause: Q(e) } : null;
			t = new q(-32002, {
				...n,
				...i
			});
		} else {
			let e;
			switch (a) {
				case -32603:
				case -32602:
				case -32600:
				case -32601:
				case -32700:
				case -32012:
				case -32001:
				case -32004:
				case -32014:
				case -32020:
				case -32010:
				case -32009:
				case -32007:
				case -32006:
				case -32015:
					e = { __serverMessage: i };
					break;
				default: typeof r == "object" && !Array.isArray(r) && (e = r);
			}
			t = new q(a, e);
		}
	} else t = new q(10, {
		error: e,
		message: typeof e == "object" && e && "message" in e && typeof e.message == "string" ? e.message : "Malformed JSON-RPC error with no message attribute"
	});
	return J(t, $), t;
}
function xe(e) {
	return typeof e == "object" && !!e && "code" in e && "message" in e && (typeof e.code == "number" || typeof e.code == "bigint") && typeof e.message == "string";
}
export { f as $, fe as A, c as B, R as C, me as D, he as E, W as F, ae as G, p as H, H as I, y as J, se as K, B as L, G as M, le as N, pe as O, ue as P, ne as Q, V as R, L as S, F as T, l as U, m as V, ie as W, v as X, _ as Y, te as Z, ce as _, i as a, b as at, j as b, t as c, h as ct, k as d, ye as dt, u as et, D as f, J as ft, A as g, T as h, e as i, S as it, U as j, de as k, w as l, q as lt, N as m, o as n, C as nt, n as o, d as ot, E as p, oe as q, a as r, x as rt, r as s, re as st, s as t, g as tt, O as u, $ as ut, I as v, z as w, P as x, M as y, ee as z };
