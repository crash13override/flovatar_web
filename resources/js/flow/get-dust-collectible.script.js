import * as fcl from "@onflow/fcl"
import * as t from "@onflow/types"

export async function getDustCollectibleScript(address, collectibleId) {
    if (address == null) return null

    return await fcl
        .query({
            cadence: `

import FlovatarDustCollectible from 0xFlovatar

access(all) fun main(address:Address, collectibleId:UInt64) : FlovatarDustCollectible.FlovatarDustCollectibleData? {
    // get the accounts' public address objects
    return FlovatarDustCollectible.getCollectible(address: address, collectibleId: collectibleId)
}
`,
            args: (arg, t) => [
                arg(address, t.Address),
                arg(''+collectibleId, t.UInt64)
            ],
        });

}

// Same data without the SVG (svg = nil): getCollectible builds the SVG on chain and exceeds the script computation
// limit for heavy collectibles. Same Cadence as cadence/scripts/get_collectible_light.cdc.
export async function getDustCollectibleLightScript(address, collectibleId) {
    if (address == null) return null

    return await fcl
        .query({
            cadence: `

import FlovatarDustCollectible from 0xFlovatar

access(all) fun main(address: Address, collectibleId: UInt64): FlovatarDustCollectible.FlovatarDustCollectibleData? {
    if let collection = getAccount(address).capabilities.borrow<&FlovatarDustCollectible.Collection>(FlovatarDustCollectible.CollectionPublicPath) {
        if let collectible = collection.borrowDustCollectible(id: collectibleId) {
            return FlovatarDustCollectible.FlovatarDustCollectibleData(
                id: collectibleId,
                mint: collectible.mint,
                series: collectible.series,
                name: collectible.getName(),
                svg: nil,
                combination: collectible.combination,
                creatorAddress: collectible.creatorAddress,
                layers: collectible.getLayers(),
                bio: collectible.getBio(),
                metadata: collectible.getMetadata()
            )
        }
    }
    return nil
}
`,
            args: (arg, t) => [
                arg(address, t.Address),
                arg(''+collectibleId, t.UInt64)
            ],
        });

}
