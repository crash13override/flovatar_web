import FlovatarDustCollectible from "../contracts/FlovatarDustCollectible.cdc"

// Collectible ids with an equipped Flovatar background (backfill: run it, then `collectibles:resync <ids> --write`).
access(all) fun main(): [UInt64] {
    return FlovatarDustCollectible.getCollectiblesWithBackground()
}
