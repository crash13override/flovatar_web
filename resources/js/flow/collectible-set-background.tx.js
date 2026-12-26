import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Psyche background: equips a Flovatar background Flobit on a Psyche Likee (FlovatarDustCollectible.setBackground,
// contract update 2026-12). The Flobit is escrowed by the contract under the collectible id and follows it on
// transfers/sales; the previously equipped one comes back to the wallet. Same Cadence as the flovatar-security kit
// file transactions/collectible_set_background.cdc.
export async function collectibleSetBackgroundTx(collectibleId, background) {

    return await fcl
        .mutate({
            cadence: `
import NonFungibleToken from 0xNonFungible
import FlovatarComponent, FlovatarDustCollectible from 0xFlovatar

// Equips a Flovatar background Flobit (FlovatarComponent, category "background") on a Psyche Likee
// (FlovatarDustCollectible). The Flobit is escrowed by the contract under the collectible id and follows it on
// transfers and sales; the previously equipped background (if any) comes back to this wallet.
transaction(collectibleId: UInt64, background: UInt64) {

    let collectibleCollection: auth(FlovatarDustCollectible.PrivateEnt) &FlovatarDustCollectible.Collection
    let componentCollection: auth(NonFungibleToken.Withdraw) &FlovatarComponent.Collection

    prepare(account: auth(Storage) &Account) {
        self.collectibleCollection = account.storage.borrow<auth(FlovatarDustCollectible.PrivateEnt) &FlovatarDustCollectible.Collection>(from: FlovatarDustCollectible.CollectionStoragePath)
            ?? panic("No Stardust Collectible collection in this wallet")
        self.componentCollection = account.storage.borrow<auth(NonFungibleToken.Withdraw) &FlovatarComponent.Collection>(from: FlovatarComponent.CollectionStoragePath)
            ?? panic("No Flobit collection in this wallet")
    }

    execute {
        let collectible = self.collectibleCollection.borrowDustCollectiblePrivate(id: collectibleId)
            ?? panic("This Psyche Likee is not in this wallet")
        let backgroundNFT <- self.componentCollection.withdraw(withdrawID: background) as! @FlovatarComponent.NFT
        let previous <- collectible.setBackground(background: <-backgroundNFT)
        if previous != nil {
            self.componentCollection.deposit(token: <-previous!)
        } else {
            destroy previous
        }
    }
}
`,
            args: (arg, t) => [
                arg(''+collectibleId, t.UInt64),
                arg(''+background, t.UInt64)
            ],
            limit: 1500
        });

}
