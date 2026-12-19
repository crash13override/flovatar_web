import * as fcl from "@onflow/fcl"

/**
 * ĐUST balance of an account (read-only; 0.0 without a ĐUST vault). FlovatarDustToken lives at 0xFlovatar
 * (mainnet 0x921ea449dffec68a / testnet 0x2c6a4c4342aeca55), balance capability FlovatarDustToken.VaultBalancePath.
 */
export async function getDustBalanceScript(address) {
    return await fcl.query({
        cadence: `
import FungibleToken from 0xFungible
import FlovatarDustToken from 0xFlovatar

access(all) fun main(address: Address): UFix64 {
    if let b = getAccount(address).capabilities.borrow<&{FungibleToken.Balance}>(FlovatarDustToken.VaultBalancePath) {
        return b.balance
    }
    return 0.0
}
`,
        args: (arg, t) => [arg(address, t.Address)],
    });
}
