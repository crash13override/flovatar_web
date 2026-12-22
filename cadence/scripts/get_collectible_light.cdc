import FlovatarDustCollectible from "../contracts/FlovatarDustCollectible.cdc"

// Light version of get_collectible.cdc: the same FlovatarDustCollectibleData, but with svg = nil.
// FlovatarDustCollectible.getCollectible builds the SVG on chain (series prefix + every layer template + suffix,
// joined with String.concat), which exceeds the access-node script computation limit (100,000) for collectibles
// with big templates (e.g. #822, #825 and every one with the 257 KB legs template #10). The indexer composes the
// SVG off-chain from the series/template data instead (App\Services\Flow\CollectibleSvgComposer).
// Returns nil when `address` does not hold the collectible, like get_collectible.cdc.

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
