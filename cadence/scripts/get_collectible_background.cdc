import FlovatarDustCollectible from "../contracts/FlovatarDustCollectible.cdc"

// Flovatar background (FlovatarComponent, category "background") equipped on a Psyche Likee, nil = none.
// The Flobit is escrowed by the contract (BackgroundVault) under the collectible id and follows it on transfers.
// Fails with "has no member" on a FlovatarDustCollectible without the feature (mainnet before the 2026-12 update):
// App\Support\PsycheBackground treats that as "not supported" and caches it.
access(all) fun main(collectibleId: UInt64): FlovatarDustCollectible.BackgroundData? {
    return FlovatarDustCollectible.getBackgroundData(id: collectibleId)
}
