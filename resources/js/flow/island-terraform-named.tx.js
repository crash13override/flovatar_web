import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Asteroid Islands: terraform AND name the island in ONE transaction (builder review dialog, optional name). Same as
// island-terraform.tx.js (burn 1 TerraKit land deed, or fuse 5 of the same rarity; mint the island with the chosen scene
// and optional tint; set up the island collection), then setName on the new island (terraform returns its id). Used only
// when a name is given: the no-name path keeps the pinned island-terraform template byte for byte. Free: no payment
// arguments (the builder hides the name field when the contract has a "name" fee). Contract: FlovatarAsteroidIsland.
export async function islandTerraformNamedTx(deedIds, layers, tint, name) {
    const entries = Object.entries(layers || {});
    return await fcl
        .mutate({
            cadence: `
import NonFungibleToken from 0xNonFungible
import FlovatarComponent from 0xFlovatar
import FlovatarAsteroidIsland from 0xIslands

transaction(deedIds: [UInt64], layers: {String: UInt64}, tint: String?, name: String) {
    let deeds: @[FlovatarComponent.NFT]
    let collection: auth(FlovatarAsteroidIsland.Edit) &FlovatarAsteroidIsland.Collection

    prepare(signer: auth(Storage, Capabilities) &Account) {
        if signer.storage.type(at: FlovatarAsteroidIsland.CollectionStoragePath) == nil {
            signer.storage.save(<-FlovatarAsteroidIsland.createEmptyCollection(nftType: Type<@FlovatarAsteroidIsland.NFT>()), to: FlovatarAsteroidIsland.CollectionStoragePath)
        }
        if !signer.capabilities.get<&FlovatarAsteroidIsland.Collection>(FlovatarAsteroidIsland.CollectionPublicPath).check() {
            signer.capabilities.unpublish(FlovatarAsteroidIsland.CollectionPublicPath)
            signer.capabilities.publish(
                signer.capabilities.storage.issue<&FlovatarAsteroidIsland.Collection>(FlovatarAsteroidIsland.CollectionStoragePath),
                at: FlovatarAsteroidIsland.CollectionPublicPath)
        }
        self.collection = signer.storage.borrow<auth(FlovatarAsteroidIsland.Edit) &FlovatarAsteroidIsland.Collection>(from: FlovatarAsteroidIsland.CollectionStoragePath)!

        let components = signer.storage.borrow<auth(NonFungibleToken.Withdraw) &FlovatarComponent.Collection>(from: FlovatarComponent.CollectionStoragePath)
            ?? panic("No FlovatarComponent collection")
        self.deeds <- []
        for id in deedIds {
            self.deeds.append(<-(components.withdraw(withdrawID: id) as! @FlovatarComponent.NFT))
        }
    }

    execute {
        let islandId = FlovatarAsteroidIsland.terraform(deeds: <-self.deeds, layers: layers, tint: tint, collection: self.collection, payment: nil)
        let island = self.collection.borrowIslandForEdit(id: islandId) ?? panic("Island not found")
        island.setName(name, payment: nil)
    }
}
`,
            args: (arg, t) => [
                arg((Array.isArray(deedIds) ? deedIds : [deedIds]).map((x) => '' + x), t.Array(t.UInt64)),
                arg(entries.map(([k, v]) => ({key: '' + k, value: '' + v})), t.Dictionary({key: t.String, value: t.UInt64})),
                arg(tint ? '' + tint : null, t.Optional(t.String)),
                arg('' + name, t.String),
            ],
            limit: 9999
        });
}
