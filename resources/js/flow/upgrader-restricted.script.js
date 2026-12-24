import * as fcl from "@onflow/fcl"
import * as t from "@onflow/types"

// Flobit Upgrader: which of these Flobits are restricted (FlovatarComponentTemplate restrictions registry) and whether
// the wallet itself is. The contract's commitUpgrade refuses both ("Restricted: ..."), so the /upgrader picker hides
// restricted Flobits and turns the button off for a restricted wallet.
export async function upgraderRestrictedScript(address, ids) {
    return await fcl
        .query({
            cadence: `
import FlovatarComponent, FlovatarComponentTemplate from 0xFlovatar

access(all) fun main(address: Address, ids: [UInt64]): {String: AnyStruct} {
    let nftType = Type<@FlovatarComponent.NFT>()
    let restricted: [UInt64] = []
    for id in ids {
        if FlovatarComponentTemplate.isIDRestricted(nftType: nftType, id: id) {
            restricted.append(id)
        }
    }
    return {"ids": restricted, "address": FlovatarComponentTemplate.isAddressRestricted(address)}
}
`,
            args: (arg, t) => [
                arg(address, t.Address),
                arg(ids.map(id => '' + id), t.Array(t.UInt64))
            ]
        });
}
