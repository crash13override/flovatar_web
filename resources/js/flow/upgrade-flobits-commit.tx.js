import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Flobit Upgrader v2, step 1/2: commit 10 Flobits (same series + rarity) and 20 DUST.
// The new Flobit is drawn in a LATER block by upgradeFlobitsRevealTx (or the site's revealer) and lands in the Inbox.
export async function upgradeFlobitsCommitTx(componentIds) {

    return await fcl
        .mutate({
            cadence: `
import FlovatarComponent, FlovatarDustToken, FlovatarComponentUpgrader from 0xFlovatar
import NonFungibleToken from 0xNonFungible
import FungibleToken from 0xFungible

transaction(componentIds: [UInt64]) {

    let components: @[FlovatarComponent.NFT]
    let payment: @{FungibleToken.Vault}
    let recipient: Address

    prepare(signer: auth(BorrowValue) &Account) {
        assert(componentIds.length == 10, message: "Select exactly 10 Flobits")
        let collection = signer.storage.borrow<auth(NonFungibleToken.Withdraw) &FlovatarComponent.Collection>(
            from: FlovatarComponent.CollectionStoragePath
        ) ?? panic("Could not borrow your Flobit collection")
        self.components <- []
        for id in componentIds {
            self.components.append(<- (collection.withdraw(withdrawID: id) as! @FlovatarComponent.NFT))
        }
        let dust = signer.storage.borrow<auth(FungibleToken.Withdraw) &FlovatarDustToken.Vault>(
            from: FlovatarDustToken.VaultStoragePath
        ) ?? panic("Could not borrow your DUST vault")
        self.payment <- dust.withdraw(amount: FlovatarComponentUpgrader.getUpgradePrice())
        self.recipient = signer.address
    }

    execute {
        FlovatarComponentUpgrader.commitUpgrade(
            components: <- self.components,
            vault: <- self.payment,
            address: self.recipient
        )
    }
}
`,
            args: (arg, t) => [
                arg(componentIds.map(id => '' + id), t.Array(t.UInt64))
            ],
            limit: 2500
        });

}
