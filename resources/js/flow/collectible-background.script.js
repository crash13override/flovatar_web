import * as fcl from "@onflow/fcl"
import * as t from "@onflow/types"

// Psyche background (collectible page, owner view): the equipped Flovatar background + which of the wallet's background
// Flobits are usable. setBackground refuses restricted Flobits / a restricted collectible (FlovatarComponentTemplate
// restrictions, like the /upgrader picker), so the picker hides them and the slot turns off for a restricted item.
export async function collectibleBackgroundScript(address, collectibleId, ids) {
    return await fcl
        .query({
            cadence: `
import FlovatarComponent, FlovatarComponentTemplate, FlovatarDustCollectible from 0xFlovatar

access(all) fun main(address: Address, collectibleId: UInt64, ids: [UInt64]): {String: AnyStruct} {
    let restricted: [UInt64] = []
    for id in ids {
        if FlovatarComponentTemplate.isIDRestricted(nftType: Type<@FlovatarComponent.NFT>(), id: id) {
            restricted.append(id)
        }
    }
    return {
        "background": FlovatarDustCollectible.getBackgroundData(id: collectibleId),
        "restricted": restricted,
        "collectibleRestricted": FlovatarComponentTemplate.isIDRestricted(nftType: Type<@FlovatarDustCollectible.NFT>(), id: collectibleId),
        "addressRestricted": FlovatarComponentTemplate.isAddressRestricted(address)
    }
}
`,
            args: (arg, t) => [
                arg(address, t.Address),
                arg(''+collectibleId, t.UInt64),
                arg(ids.map(id => '' + id), t.Array(t.UInt64))
            ]
        });
}
