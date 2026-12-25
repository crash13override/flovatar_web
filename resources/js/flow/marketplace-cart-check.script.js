import * as fcl from "@onflow/fcl"
import * as t from "@onflow/types"

// Marketplace cart / sweep: fresh on-chain state of FlovatarMarketplace listings right before the bulk-buy transaction
// is built (the indexer list can be seconds or minutes old). Per item: the price the seller lists it at now (nil = not
// listed by that seller any more) and whether it can be bought (restricted id/seller, Flovatar creator without a FLOW
// receiver — the same checks the bulk-buy transaction skips on). Also the buyer's FLOW (balance, available after the
// storage reserve) and restriction. kinds[i]: 0 = Flobit, 1 = Flovatar.
export async function marketplaceCartCheckScript(buyer, sellers, ids, kinds) {
    return await fcl
        .query({
            cadence: `
import Flovatar, FlovatarComponent, FlovatarComponentTemplate, FlovatarMarketplace from 0xFlovatar
import FungibleToken from 0xFungible
import FlowToken from 0xFlowToken

access(all) struct Listing {
    access(all) let price: UFix64?
    access(all) let ok: Bool
    init(price: UFix64?, ok: Bool) {
        self.price = price
        self.ok = ok
    }
}

access(all) fun main(buyer: Address?, sellers: [Address], ids: [UInt64], kinds: [UInt8]): {String: AnyStruct} {
    let items: [Listing] = []
    var i = 0
    while i < ids.length {
        let id = ids[i]
        let seller = sellers[i]
        let kind = kinds[i]
        i = i + 1
        let market = getAccount(seller).capabilities.borrow<&{FlovatarMarketplace.SalePublic}>(FlovatarMarketplace.CollectionPublicPath)
        if market == nil || !market!.isInstance(Type<@FlovatarMarketplace.SaleCollection>()) {
            items.append(Listing(price: nil, ok: false))
            continue
        }
        if kind == 0 {
            let price = market!.getFlovatarComponentPrice(tokenId: id)
            if price == nil || market!.getFlovatarComponent(tokenId: id) == nil {
                items.append(Listing(price: nil, ok: false))
                continue
            }
            items.append(Listing(price: price, ok: !FlovatarComponentTemplate.isRestricted(nftType: Type<@FlovatarComponent.NFT>(), id: id, owner: seller)))
        } else {
            let price = market!.getFlovatarPrice(tokenId: id)
            let flovatar = market!.getFlovatar(tokenId: id)
            if price == nil || flovatar == nil {
                items.append(Listing(price: nil, ok: false))
                continue
            }
            var ok = !FlovatarComponentTemplate.isRestricted(nftType: Type<@Flovatar.NFT>(), id: id, owner: seller)
            if ok {
                ok = getAccount(flovatar!.getMetadata().creatorAddress).capabilities.get<&FlowToken.Vault>(/public/flowTokenReceiver).borrow() != nil
            }
            items.append(Listing(price: price, ok: ok))
        }
    }
    let out: {String: AnyStruct} = {"items": items}
    if buyer != nil {
        let acct = getAccount(buyer!)
        out["balance"] = acct.capabilities.borrow<&{FungibleToken.Balance}>(/public/flowTokenBalance)?.balance ?? 0.0
        out["available"] = acct.availableBalance
        out["restricted"] = FlovatarComponentTemplate.isAddressRestricted(buyer!)
    }
    return out
}
`,
            args: (arg, t) => [
                arg(buyer || null, t.Optional(t.Address)),
                arg(sellers, t.Array(t.Address)),
                arg(ids.map(id => '' + id), t.Array(t.UInt64)),
                arg(kinds.map(k => '' + k), t.Array(t.UInt8))
            ]
        });
}
