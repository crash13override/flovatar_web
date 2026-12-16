# Asteroid Islands on Solana: `/islands` on the Solana host

Holders bring Flovatars and TerraKits (land vouchers, minted as Flobits) to Solana through the Portal. On
`solana.flovatar.com` they then:

- **terraform** an island at **`/builder/asteroid`** (the Islands builder v2, see [Builder](#builder-builderasteroid)): burn 1
  TerraKit, or fuse 5 of the same rarity into the next tier, and get Asteroid `K313/####`
- set **sky / effect / display / name**
- place or remove **residents**: their own Flovatars, in premium slots and on the display screen

This is the same flow as the Flow v4 testnet islands, with the same art, renderer approach and budgets. The islands program
is the native Solana port (flovatar-solana `programs/islands`; devnet `FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6`).

Off by default. Without `SOLANA_ISLANDS=true`, no route, markup or script of these pages exists. When it is on, only
`SOLANA_ISLANDS_HOST` changes; every other host keeps the Flow `/islands` pages.

## How it works

- **No indexer, no DB writes.** `App\Services\SolanaIslands\*` reads the chain through the server RPC, with short caches:
  - `Rpc`: keyed URL from `.env`
  - `Decoder`: Anchor accounts and Metaplex Core assets
  - `Pda`: a pure-PHP curve check (libsodium's `is_valid_point` is too strict for PDAs)
  - `Chain`: wallet, islands, residents
  - `Art`: template SVG from `island_templates`, served **only if its sha256 matches the on-chain template**
- **The keyed RPC URL never reaches the browser.** The page reads through `GET /islands/api/*` and the read-only
  `POST /islands/api/rpc`, which accepts an allowlist of read methods.
- **Transactions are built in the page** (`resources/js/sol-islands/program.mjs`). Its bytes match the Rust test-harness
  vectors. Every transaction is plain **v0 with NO address lookup table**, at most 1,232 B, with a compute-unit limit,
  because Phantom social-login / MPC and Privy embedded accounts can't sign lookup-table transactions.
  - Measured on devnet: terraform with 1 kit is 467 B / 89k CU; a 5-kit fuse is 819 B / 164k CU.
  - Resident edits are batched into as many transactions as needed. Each batch gets a fresh blockhash.
- **The holder pays fees and rent.** There is no relayer: the islands program has no sponsor path that fits the Portal's
  relayer.
  - Extension wallets (Phantom, Solflare, Backpack) use `signAndSendTransaction`.
  - The Solana account (Privy email sign-up, the same script, App ID and flow as the Portal) only *signs*. The page posts the signed bytes
    to `POST /islands/api/send`.
  - `TxGuard` broadcasts only fully signed v0/legacy transactions of ≤ 1,232 B, with no lookup tables, whose
    instructions are all islands or ComputeBudget, and whose signatures verify. Anything else gets a 400, so the route
    is not a general relay.
- **Resident status** is evaluated live (the same rules as the program's `validate_residents`):
  - `valid`
  - `not-owned` (the Flovatar left the island owner's wallet)
  - `island-owner-changed`
  - `type-not-allowed`
  - `slot-invalid`

  Ownership is checked by the program on `set_residents` and shown on the page.
- **Demo mode `?mock=1`** (like the Portal) signs and sends nothing. It gives you:
  - a demo Solana account (any email, any code; `000000` = wrong code; `?passkey=1` shows the optional Face ID parts)
  - 12 demo TerraKits and 3 demo Flovatars, with the real program config and the real template art

## Builder (`/builder/asteroid`)

Luca, 7 Dec 2026: the asteroid builder of the Solana site is the Flow testnet's **Islands builder v2** (Sportvatar-style:
category column with icons, info card, thumbnail grid, big animated preview with rarity + burn badge, Randomize / Save
PNG with the UNMINTED stamp / Terraform, review dialog with the burn confirmation, "Congratulations" → island page;
phones = the Sportvatar mobile layout). It lives on Solana only; the old `/islands/terraform` page is gone.

- **Routes** (`routes/solana-islands.php`, islands host only): `/builder/asteroid` → `SolanaIslandsController::builder`,
  registered only when the islands host IS the Solana site host (`SOLANA_SITE_HOST`), because the page uses the site
  layout (v2 navigation, chain pill, `window.FlovatarWallet`). `/islands/terraform` and `/islands/build` answer **302**
  to `/builder/asteroid` (to `/islands` on an islands-only host). The Flow host keeps its own `/builder/asteroid`.
  `Chain::servedOnSolana()` takes `builder/asteroid` off the Flow-only list (`solana_site.flow_only` `builder/*`) on the
  Solana host while the islands are served there; it is also in the Solana sitemap.
- **One builder, two chains.** Markup `resources/views/islands/partials/builder.blade.php` (shared with the Flow
  host's `/islands/build`, whose output is byte-identical; chain-specific lines are column-0 `@if($isbSol)` blocks).
  Component `resources/js/islands/builder.mjs` (`islandsBuilder(chain)`), with an adapter per chain:
  - Flow: `resources/js/app/islands.js` (FCL scripts, Cadence transactions; fx bundle `i`)
  - Solana: `resources/js/sol-asteroid/chain.mjs` (bundle `js/sol-asteroid.js` + `css/sol-asteroid.css` = the same
    `layouts/_islands-builder.scss`), pushed into the layout's `head-scripts` so it registers `solAsteroidBuilder`
    before app.js starts Alpine. **No FCL** in it.
- **Solana adapter:** wallet = the site wallet (Connect opens the site picker); TerraKits = `GET /islands/api/wallet/{address}`
  (`terrakits`, shown as "TerraKit #<flow id>", the asset is what burns; art = the voucher's Flow template image,
  `SOLANA_CHAIN_ART_HOST` or this site); unopened TerraKit packs open in place only where the Solana pack pages are
  served (`sol.api.packs` + `sol.api.pack-open`, same `open_pack` path as `/pack`); review = `simulateTransaction` of the
  real terraform transaction through `/islands/api/rpc` ("The islands program accepts this scene"); terraform = the
  program client's `terraformIx` (plain v0, no lookup table), signed with `FlovatarWallet.signTransaction`, relayed by
  `/islands/api/send` (TxGuard), confirmed through the server RPC, then the serial is read back from
  `/islands/api/islands` (island address = PDA of the first TerraKit) → `/islands/{serial}?new=1`. Paused program or a
  wallet on another cluster → disabled CTA with the reason. Cost line: "network fee + storage (about 0.005 SOL)".
- **No size figures for users:** the size meter is never rendered on the Solana host (even with
  `ISLANDS_SHOW_SIZE_METER`), over-budget errors use the same "This combination can't be terraformed" text.
- Devnet end-to-end (7 Dec 2026, local server, QA wallet `F2XD…t3Ht`): common TerraKit #72103 → **K313/0004** (island #4),
  tx `CmHzzf8QK43dq3oKUuMseLDrt2WkqpfYYVbfFRLPtHgdqQHEB9HsFY2VjofSjBvuiahRv5LvJG3HpujnXVfk6HN`; the wallet-refusal path
  shows "You cancelled the transaction in your wallet.".

## Belt (/islands on the Solana site host)

`/islands` of the Solana **site** host (`SOLANA_SITE_HOST`, `Chain::isSolana()`) is the WebGL Asteroid belt of testnet's
Flow `/islands`, fed by this program, inside the site's v2 layout (nav, wallet, footer). `SolanaIslandsBeltController`:

- **Page** `sol-islands/belt.blade.php` (`x-data="solBelt"`, `resources/js/sol-belt` + `resources/scss/sol-belt.scss`,
  the Flow belt's classes): server-rendered, paginated island list (60 per page, links to `/islands/{serial}`, art
  `/islands/{serial}/scene.svg`) that the 3D belt covers once it starts. List view = no WebGL, `prefers-reduced-motion`
  (the 3D view stays one click away, in its calm mode), `?view=list`, no JS. `?demo=N` (off on mainnet) adds placeholder
  islands, `?fps=1` the stats line, `?focus=N` flies to an island; `window.__belt` = the scene (QA). The central rock
  stays under storm clouds: hovering it says "Nova City · Signal obscured" (`islands.belt.center_name`). Click an island
  → details (`/islands/api/islands/{serial}`, residents' art via `/islands/api/art/{asset}`) → "Visit the island".
  "My islands" + TerraKit counts follow the site wallet (`window.FlovatarWallet`, `sol-wallet-change`). The Terraform CTA
  goes to `/builder/asteroid`.
- **`GET /islands/api/belt`**: the Flow belt's compact manifest (`App\Services\SolanaIslands\Belt`, 10 s cache,
  `Cache-Control: public, max-age=10, s-maxage=30`): rows `[serial, rarity, name, residents, owner index, terraformed,
  has art, art key]`, owners, capacity, atlas grid, `art` URL template, no server atlases.
- **`GET /islands/api/belt/art/{serial}-{key}.svg`**: the island scene WITHOUT its sky (the cut-out that floats in
  space, no residents), 384×512 intrinsic size. `key` = hash of layers + tint + rarity (never the name), so a current
  key is `immutable` for a year; an old key gets today's art with `max-age=60`. Not throttled (a big belt loads one per
  island); cached by content key on the server.
- **No server rasteriser on this side**: the scene (`resources/js/islands/belt/scene.js`, shared with the Flow belt)
  draws the atlas pages in the browser from those SVGs (`_composePage`, 4 at a time, the page texture refreshes while
  they arrive, half-size pages on phones) and uses the same SVG for the close-up sprite. Fine for hundreds of islands;
  for a full mainnet belt, pre-made atlas pages can be listed in `atlases` later and the scene uses them first.
- The scene is a lazy chunk `js/sol-belt-scene.js` (three.js included: ~150 KB gzipped, loaded only when the 3D view
  starts); the page bundle `js/sol-belt.js` is ~19 KB gzipped.
- An islands host that is not the Solana site host, and `/islands?mock=1`, keep the islands' own page
  (`SolanaIslandsController::index`). Tests: `tests/Feature/SolanaIslandsBeltTest.php`, `tests/js/sol-belt.test.mjs`,
  `tests/js/islands-belt.test.mjs` (phone framing of a small belt).

## Island page (/islands/{serial} on the Solana site host)

`/islands/{serial}` of the Solana **site** host is testnet's Flow island page, in the site's v2 layout (nav, wallet,
footer; normal header like the Flow page). It is the **same markup and the same component**, not a copy:

- **Markup** `resources/views/islands/partials/page.blade.php` is shared: Flow's `islands/show.blade.php` includes it
  with `ispSol=false` (rendered HTML byte-identical to before the split), the Solana `sol-islands/page.blade.php` with
  `ispSol=true`. The Solana lines: only the name is on chain (no story), "Flovatars live in the scene", no Dapper note,
  the FUB block below, "Add FUB" in the owner tools.
- **Component** `resources/js/islands/page.mjs` (`islandPage(chain)`) is chain-neutral; every chain call goes through an
  adapter (`walletMixin, loadConfig, loadTemplate, loadIsland, refreshIsland, saveResidents, setLayer, setText,
  walletNfts, thumb, nftLink, ownerLink, sealed, errorText, …`). Flow: `resources/js/app/islands.js` (FCL). Solana:
  `resources/js/sol-island/chain.mjs` (`solIslandPage`, bundle `js/sol-island.js` + `css/sol-island.css`): maps
  `/islands/api/islands/{serial}` to the Flow page shape, the site wallet (`window.FlovatarWallet`) signs, the islands
  program's resident / layer / name instructions go through `/islands/api/send` like the builder.
  Residents are composed in the browser (`composeAlways`). Same owner tools as testnet: pick & place (scene slots =
  Flovatars, display = any NFT), Save (one approval), Change sky / effect, Name.
- **The island's FUB** (`App\Services\SolanaIslands\IslandFub`, 15 s cache, "no FUB" cached too): FubState PDA
  `["fub", island asset]` of `solfub.program_id` (or the island's `fub` field), name/layers/supply/price from the chain
  (FubState + item chunks `["fubitems", fub, u16]`), the creator's draft (if on this server) only adds the description
  and the preview image. Suspended FUBs, or a FUB bound to another island, are ignored. Partial
  `sol-islands/partials/fub.blade.php`:
  - **published** (open / paused / sold out): card with name, image, F.U.N.s minted / supply, price, items, creator,
    **Visit the FUB** → `/fub/{id}`, newest 12 F.U.N.s;
  - **committed, not published**: "A FUB is under construction"; its creator (site wallet address match in the
    browser, `sol-island/fub.mjs`, the page stays cacheable) gets "Your FUB on this island" → the studio draft;
  - **no FUB**: the owner gets **Add FUB** → `/builder/fub?island={asset}`. The studio
    (`resources/js/solfub/island-pick.mjs`) keeps that island for the visit (sessionStorage) and preselects it once at
    Commit when it is free. Visitors see nothing.
  - FUB on Solana off on the host (`CrossChain::fubHere`): no FUB block, no Add FUB.
- **FUB page → island**: `/fub/{id}` shows "Built on island K313/000N" (`[data-fub=island]`) from
  `GET /islands/api/asset/{asset}` (the island card of an asset, 30 s cache, 404 if unknown).
- og tags: the island name + designation, `og:image` = `/islands/{serial}/scene.svg`, the FUB in the description.
  The chain down: the page still renders and the browser says so.
- `?mock=1` and an islands host that is not the site host keep the islands' own page (`sol-islands/show.blade.php`).
- Tests: `tests/Feature/SolanaIslandPageTest.php` (layout, FUB states with the real devnet FubState/items in
  `tests/Fixtures/sol-fub-devnet.json`, Add FUB, asset API, chain down), `IslandsTest::…flow_variant_of_the_shared_markup`,
  `tests/js/island-page.test.mjs` (component on a fake adapter, Solana mapping, creator view, studio preselect).

## Integrator: deploy to solana.flovatar.com

Branch `feature/solana-islands` sits on top of `feature/solana-portal` (local commits only; the repo is public).

1. **Merge** `feature/solana-islands` into the branch the Forge site deploys (`feature/solana-portal`, site 3538172).
   It touches only:
   - new files under `app/Services/SolanaIslands`, `config/solana_islands.php`, `routes/solana-islands.php`
   - views `sol-islands/*`, `resources/js/sol-islands/*`, `resources/scss/sol-islands.scss`
   - 2 new `webpack.mix.js` entries
   - `routes/web.php`: the include, placed before the Flow islands routes
   - `VerifyCsrfToken`: `islands/api/rpc` and `islands/api/send` are exempt. They are JSON, cookie-less and rate-limited.
2. **`.env` on the site** (add):
   ```
   SOLANA_ISLANDS=true
   SOLANA_ISLANDS_HOST=solana.flovatar.com          # defaults to PORTAL_HOST
   SOLANA_ISLANDS_RPC_URL=<Helius devnet URL with key>   # server only; the same key as the portal service is fine
   SOLANA_ISLANDS_CLUSTER=devnet
   SOLANA_ISLANDS_PROGRAM=FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6
   # optional:
   SOLANA_ISLANDS_TESTNET_ART=                      # empty = this site serves /api/image/nobg/{id} (shares the testnet DB)
   SOLANA_ISLANDS_ART_FILE=                         # only on machines WITHOUT the island_templates table
   ```
   The Solana account needs nothing new: it reuses `PORTAL_PRIVY_APP_ID` (public) and the `js/portal-privy` build the
   Portal already has. **Never** put the Privy app secret here.
3. **Migrations: none.** There are no new tables. The page reads `island_templates` (the existing Flow islands table) for
   the art. Templates whose bytes don't match the chain's sha256 are left out, never guessed.
4. **Build:** the normal deploy script (`npm ci && npm run production`, which runs `mix --production` and then
   `bin/fx-assets.mjs`). `npm run portal:privy` is only needed if the Portal's script isn't built yet.
   - Do not run bare `npx mix`: it leaves the lazy bundles in `public/fx/`, and `CrmAdminEntryTest` fails on that.
   - On an Apple-silicon Mac, `mix` can exit with `spawn Unknown system error -86` after "Compiled Successfully". That is
     the x86 build-notification helper failing, not the build, but it skips the `&& node bin/fx-assets.mjs` step. Run
     that step by hand. Linux servers are not affected.
5. **Redis must be up**: the API routes use the site's Redis throttle, as the rest of the site does. Then run
   `php artisan config:clear && php artisan route:clear` (or `optimize`).
6. **Check:**
   - `curl -s https://solana.flovatar.com/islands/api/config | jq '.program, (.templates|length)'`, which should give
     `"FH1Q…"` and `146`
   - `/islands?mock=1` renders
   - `/islands` shows "TEST · Solana devnet" and noindex
7. **What to flip later:**
   - `SOLANA_ISLANDS_CLUSTER=mainnet-beta`, plus the mainnet program id, mainnet RPC and `uri_base` (admin
     `set_settings`)
   - **unpausing on mainnet is an admin op in flovatar-solana**, not a web change
   - kill switch: `SOLANA_ISLANDS=false` removes everything

Program side (flovatar-solana branch `islands-devnet`): `docs/DEVNET-ISLANDS.md` lists every devnet admin and TEST-supply
transaction. It also documents the scripts:
- `clients/islands/scripts/devnet-open.mjs` (idempotent)
- `clients/islands/scripts/devnet-test-supply.mjs`

## Tests

| What | Command |
|---|---|
| PHP | `php artisan test --filter=SolanaIsland` (SolanaIslands* + SolanaIslandPageTest) |
| JS | `node --test tests/js/sol-islands.test.mjs tests/js/islands-builder.test.mjs tests/js/island-page.test.mjs` |
| E2E | `~/flovatar-kb/testnet/sol-islands-web/` (outside the repo: they use a devnet test keypair) |

- **PHP** has two test files:
  - `tests/Unit/SolanaIslandsDecoderTest.php`: real devnet accounts and a real signed transaction from
    `tests/Fixtures/sol-islands-devnet.json`
  - `tests/Feature/SolanaIslandsTest.php`: routes, host gating, no secrets in the page, the API against a fake RPC fed
    with the same devnet bytes, and the /send guard
- **JS** covers: PDAs and instruction bytes vs the Rust vectors, the v0 / no-lookup-table / 1,232 B rules, resident
  batching, error messages, the scene renderer and the demo service.
- **E2E** has three scripts:
  - `e2e-devnet.mjs`: real devnet transactions via a Phantom stand-in that signs with the TEST keypair
  - `e2e-face.mjs`: the Face ID path through `/islands/api/send`
  - `e2e-mock.mjs`: `?mock=1`, desktop and phone
