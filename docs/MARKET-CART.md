# Marketplace cart + sweep (Flow Wallet)

Owner request (Luca, Dec 2026): bulk buy of marketplace listings in one transaction and "sweep up to a price".
Flow Wallet only; Dapper users keep the one-by-one Buy Now (cart and sweep are hidden, short note in the panel).

## Pieces

| Piece | File |
|---|---|
| Bulk-buy transaction | `resources/js/flow/marketplace-bulk-buy.tx.js` (passkey pin `marketplace-bulk-buy` in `config/passkey-templates.php`) |
| Fresh listing check (read-only) | `resources/js/flow/marketplace-cart-check.script.js` |
| Pure rules (cart, chunking, statuses, sweep pick, settle) | `resources/js/app/market-cart-logic.mjs` (node tests `tests/js/market-cart.test.mjs`) |
| Alpine store `cart` (localStorage, review, buy loop, sweep) | `resources/js/app/market-cart.js`; window helpers `marketCartCheck` / `marketBulkBuy` in `resources/js/actions.js` |
| Markup / style | `resources/views/partials/v2/market-cart.blade.php`, `resources/scss/v2/_market-cart.scss` (site v2 only) |
| Sweep candidates API | `GET /api/v2/marketplace/sweep` → `App\Support\MarketSweep` (tests `tests/Feature/MarketCartTest.php`) |
| Entry points | `+ Cart` on marketplace cards (`partials/sale`), Sweep/Cart buttons in the marketplace title row, "Add to cart" on Flobit + Flovatar item pages, "Sweep this design" on Flobit type pages, floating cart pill, `/upgrader` "Buy the missing N (cheapest ~X FLOW)" |

## Transaction rules (no contract change)

- One call of the SAME `FlovatarMarketplace.SalePublic.purchaseFlovatarComponent` / `purchaseFlovatar` per item as the single
  Buy, so the marketplace cut (5 %) and the Flovatar royalty (1 % to the creator) are exactly those of N single purchases.
- Per item it withdraws exactly the price the seller lists it at NOW (the contract gives every token beyond the cuts to the
  seller, so overpaying is never an option). `maxPrices[i]` = the on-chain price the buyer saw in the review.
- Skipped inside the transaction, nothing withdrawn: not listed by that seller any more (also a "phantom" price with no NFT,
  `changeFlovatarComponentPrice` accepts any id), price above `maxPrices[i]`, restricted id or seller
  (`FlovatarComponentTemplate.isRestricted`), the buyer's own listing, a Flovatar whose creator has no FLOW receiver.
- Clean errors (whole tx reverts, only the network fee is charged): `Not enough FLOW in your wallet for this cart`,
  `Nothing bought: every item was sold, delisted or now costs more`, `Restricted: this address is restricted`.
- At most 40 items per transaction in Cadence; the site splits by measured computation (below).

## Size per transaction (mainnet fork, 25 Dec 2026)

Flobits: 1 → 428, 5 → 984–1,137, 10 → 2,046, 20 → 4,149, 30 → 6,006 (30 different sellers 6,537), 40 → 7,460.
Flovatars: 2 → 988, 10 → 4,788, 15 → 7,632. Mixed 3 + 1 → 1,198. 29 skipped + 1 bought → 1,056.
Site plan: `COST = {base 150, flobit 230, flovatar 520}`, budget 7,200, max 30 items → **30 Flobits or 13 Flovatars per
signature**; bigger carts/sweeps = several signatures sent one after the other (the v2 loader shows "Cart · transaction 2
of 3"). Computation limit sent = planned × 1.5 (min 1,000, max 9,999); the storage check reserves the max fee of that
limit, so the review requires `available ≥ total + 0.0001 + 0.00004 × limit + 0.001`.

## Flow in the browser

1. Cart in localStorage `flovatar.cart.v1:<network>` (follows other tabs). Only FLOW listings of Flobits/Flovatars, never
   your own, never with a Dapper wallet.
2. Review: `marketplace-cart-check` re-reads every item on chain (batches of 100) + the wallet's available FLOW → statuses
   ok / cheaper / price went up ("Buy at <new price>") / sold or delisted / can't be bought / your own listing.
3. Buy: chunks sent one by one; each sealed result is matched against the purchase events → bought vs skipped ("sold or
   changed price while you were signing, not charged"). A declined chunk stops the loop; bought items leave the cart.
4. Sweep: `GET /api/v2/marketplace/sweep?kind&rarity&category&templateid&series&layers&maxprice&count` returns the
   cheapest `count × 2 + 20` candidates from the indexer (same hiding rules as the list); the browser drops its own and
   cart items, re-checks them on chain, picks the cheapest `count` at ≤ max price and shows the total before signing.
   `/marketplace#sweep=1&...` opens the panel pre-filled (Upgrader shortcut, `sweepHash()` / `sweepFromHash()`).
   Default "How many" = 10 (`SWEEP_DEFAULT`), also for "Sweep this design" on Flobit type pages.

## Listing txs (Flow Wallet)

`component-sale-create/update/cancel.tx.js` create the seller's `FlovatarMarketplace.SaleCollection` when it is missing and
publish the capability issued for `FlovatarMarketplace.CollectionStoragePath` (the path they save it to, like the Flovatar
sale txs). Until 26 Dec 2026 they issued it for `FlovatarComponent.CollectionStoragePath`: a first-time seller's first
Flobit listing could not be bought and every further listing failed (mainnet fork `fork_sale_create_check.py`; 0 of 411
sellers affected). Guarded by `tests/js/sale-collection-path.test.mjs`; passkey pins updated.

## Tests / tools (outside the repo)

`~/work/bulkbuy/tools/`: `fork_test.py` (23 checks: all bought, delisted/sold/raised/own/restricted skipped and not charged,
lowered price bought at the new price, insufficient FLOW, nothing buyable, royalty + cut == single purchases, mixed cart,
sizes), `fork_sale_create_check.py` (first-time seller lists, someone buys, second listing, reprice, cancel;
`EXPECT_FIXED=1 BULKBUY_WEB=<worktree>`), `fork_measure.py` (worst cases), `fork_replay.py` (replays a tx captured on staging on the fork), `tn_seed.py`
(testnet listings), `tn_verify.py` (testnet tx summary). Notes: `~/flovatar-kb/notes/bulk-buy/STATUS.md`.
