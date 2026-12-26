import FlovatarDustCollectible from "../contracts/FlovatarDustCollectible.cdc"

// Collectible ids with an equipped Flovatar background (backfill: collectibles:resync --backgrounds).
access(all) fun main(): [UInt64] {
    return FlovatarDustCollectible.getCollectiblesWithBackground()
}
