import * as fcl from "./fcl-tx"
import * as t from "@onflow/types"

// Marketplace cart / sweep (Flow Wallet only; Dapper keeps the one-by-one Buy). One signature buys several
// FlovatarMarketplace listings with the SAME purchaseFlovatarComponent / purchaseFlovatar call as the single Buy, so the
// royalty and the marketplace cut are unchanged. items[i] = (sellers[i], ids[i], kinds[i] 0 = Flobit / 1 = Flovatar,
// maxPrices[i] = the most the buyer agreed to pay). Exactly the listed price is withdrawn per item bought; an item that
// is no longer listed by that seller, costs more than its max price, is restricted, is the buyer's own listing or (a
// Flovatar) whose creator can't receive the royalty is SKIPPED and nothing is withdrawn for it.
// limit = computation limit picked by the caller (resources/js/app/market-cart-logic.mjs, measured per item).
export async function marketplaceBulkBuyTx(sellers, ids, kinds, maxPrices, limit) {
    return await fcl
        .mutate({
            cadence: `
import Flovatar, FlovatarComponent, FlovatarComponentTemplate, FlovatarMarketplace from 0xFlovatar
import NonFungibleToken from 0xNonFungible
import FungibleToken from 0xFungible
import FlowToken from 0xFlowToken

// Bulk buy (cart / sweep) of FlovatarMarketplace listings: kinds[i] 0 = Flobit, 1 = Flovatar.
// Skips (no FLOW withdrawn) an item that is not listed any more, now costs more than maxPrices[i], is restricted,
// is the buyer's own listing, or a Flovatar whose creator can't receive the royalty.
transaction(sellers: [Address], ids: [UInt64], kinds: [UInt8], maxPrices: [UFix64]) {

    let flobitCap: Capability<&{FlovatarComponent.CollectionPublic}>?
    let flovatarCap: Capability<&{Flovatar.CollectionPublic}>?
    let vault: auth(FungibleToken.Withdraw) &FlowToken.Vault
    let buyer: Address

    prepare(account: auth(Storage, Capabilities) &Account) {
        assert(ids.length > 0 && ids.length <= 40, message: "Cart: 1 to 40 items per transaction")
        assert(sellers.length == ids.length && kinds.length == ids.length && maxPrices.length == ids.length, message: "Cart: list lengths differ")
        assert(!FlovatarComponentTemplate.isAddressRestricted(account.address), message: "Restricted: this address is restricted")

        self.buyer = account.address
        self.vault = account.storage.borrow<auth(FungibleToken.Withdraw) &FlowToken.Vault>(from: /storage/flowTokenVault)
            ?? panic("Could not borrow your FLOW vault")

        var flobits = false
        var flovatars = false
        for kind in kinds {
            if kind == 0 {
                flobits = true
            } else if kind == 1 {
                flovatars = true
            } else {
                panic("Cart: unknown item kind")
            }
        }

        if flobits {
            let cap = account.capabilities.get<&FlovatarComponent.Collection>(FlovatarComponent.CollectionPublicPath)
            if !cap.check() {
                account.storage.save<@{NonFungibleToken.Collection}>(<- FlovatarComponent.createEmptyCollection(nftType: Type<@FlovatarComponent.Collection>()), to: FlovatarComponent.CollectionStoragePath)
                account.capabilities.unpublish(FlovatarComponent.CollectionPublicPath)
                account.capabilities.publish(
                    account.capabilities.storage.issue<&FlovatarComponent.Collection>(FlovatarComponent.CollectionStoragePath),
                    at: FlovatarComponent.CollectionPublicPath
                )
            }
            self.flobitCap = cap
        } else {
            self.flobitCap = nil
        }

        if flovatars {
            let cap = account.capabilities.get<&Flovatar.Collection>(Flovatar.CollectionPublicPath)
            if !cap.check() {
                account.storage.save<@{NonFungibleToken.Collection}>(<- Flovatar.createEmptyCollection(nftType: Type<@Flovatar.Collection>()), to: Flovatar.CollectionStoragePath)
                account.capabilities.unpublish(Flovatar.CollectionPublicPath)
                account.capabilities.publish(
                    account.capabilities.storage.issue<&Flovatar.Collection>(Flovatar.CollectionStoragePath),
                    at: Flovatar.CollectionPublicPath
                )
            }
            self.flovatarCap = cap
        } else {
            self.flovatarCap = nil
        }
    }

    execute {
        let flobitType = Type<@FlovatarComponent.NFT>()
        let flovatarType = Type<@Flovatar.NFT>()
        var bought = 0
        var i = 0
        while i < ids.length {
            let id = ids[i]
            let seller = sellers[i]
            let kind = kinds[i]
            let maxPrice = maxPrices[i]
            i = i + 1
            if seller == self.buyer {
                continue
            }
            let market = getAccount(seller).capabilities.borrow<&{FlovatarMarketplace.SalePublic}>(FlovatarMarketplace.CollectionPublicPath)
            if market == nil || !market!.isInstance(Type<@FlovatarMarketplace.SaleCollection>()) {
                continue
            }
            if kind == 0 {
                let price = market!.getFlovatarComponentPrice(tokenId: id)
                if price == nil || price! > maxPrice || market!.getFlovatarComponent(tokenId: id) == nil {
                    continue
                }
                if FlovatarComponentTemplate.isRestricted(nftType: flobitType, id: id, owner: seller) {
                    continue
                }
                assert(self.vault.balance >= price!, message: "Not enough FLOW in your wallet for this cart")
                market!.purchaseFlovatarComponent(tokenId: id, recipientCap: self.flobitCap!, buyTokens: <- self.vault.withdraw(amount: price!))
            } else {
                let price = market!.getFlovatarPrice(tokenId: id)
                if price == nil || price! > maxPrice {
                    continue
                }
                let flovatar = market!.getFlovatar(tokenId: id)
                if flovatar == nil || FlovatarComponentTemplate.isRestricted(nftType: flovatarType, id: id, owner: seller) {
                    continue
                }
                let creator = flovatar!.getMetadata().creatorAddress
                if getAccount(creator).capabilities.get<&FlowToken.Vault>(/public/flowTokenReceiver).borrow() == nil {
                    continue
                }
                assert(self.vault.balance >= price!, message: "Not enough FLOW in your wallet for this cart")
                market!.purchaseFlovatar(tokenId: id, recipientCap: self.flovatarCap!, buyTokens: <- self.vault.withdraw(amount: price!))
            }
            bought = bought + 1
        }
        assert(bought > 0, message: "Nothing bought: every item was sold, delisted or now costs more")
    }
}
`,
            args: (arg, t) => [
                arg(sellers, t.Array(t.Address)),
                arg(ids.map(id => '' + id), t.Array(t.UInt64)),
                arg(kinds.map(k => '' + k), t.Array(t.UInt8)),
                arg(maxPrices, t.Array(t.UFix64))
            ],
            limit: limit || 9999
        });

}
