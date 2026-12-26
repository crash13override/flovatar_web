// node_modules/@privy-io/react-auth/dist/esm/formatErc20TokenAmount-BuPk9xcy.mjs
var e = 2n ** 256n - 1n, t = ({ amount: t, decimals: n }) => t === e ? "Maximum" : Intl.NumberFormat(void 0, { maximumFractionDigits: n }).format(Number(t) / 10 ** n);
export { t };
