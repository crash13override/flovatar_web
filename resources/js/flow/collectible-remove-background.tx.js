import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Psyche background: takes the Flovatar background off a Psyche Likee (FlovatarDustCollectible.removeBackground) and
// puts the Flobit back into the wallet. Same Cadence as the kit file transactions/collectible_remove_background.cdc.
export async function collectibleRemoveBackgroundTx(collectibleId) {

    return await fcl
        .mutate({
            cadence: `
import FlovatarComponent, FlovatarDustCollectible from 0xFlovatar

// Takes the Flovatar background off a Psyche Likee and puts the Flobit back into this wallet.
transaction(collectibleId: UInt64) {

    let collectibleCollection: auth(FlovatarDustCollectible.PrivateEnt) &FlovatarDustCollectible.Collection
    let componentCollection: &FlovatarComponent.Collection

    prepare(account: auth(Storage) &Account) {
        self.collectibleCollection = account.storage.borrow<auth(FlovatarDustCollectible.PrivateEnt) &FlovatarDustCollectible.Collection>(from: FlovatarDustCollectible.CollectionStoragePath)
            ?? panic("No Stardust Collectible collection in this wallet")
        self.componentCollection = account.storage.borrow<&FlovatarComponent.Collection>(from: FlovatarComponent.CollectionStoragePath)
            ?? panic("No Flobit collection in this wallet")
    }

    execute {
        let collectible = self.collectibleCollection.borrowDustCollectiblePrivate(id: collectibleId)
            ?? panic("This Psyche Likee is not in this wallet")
        let background <- collectible.removeBackground()
        if background != nil {
            self.componentCollection.deposit(token: <-background!)
        } else {
            destroy background
        }
    }
}
`,
            args: (arg, t) => [
                arg(''+collectibleId, t.UInt64)
            ],
            limit: 1000
        });

}
