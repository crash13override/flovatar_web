# The Solana site (one codebase, chain picked by the host)

`solana.flovatar.com` is the Solana side of Flovatar, served by the same Laravel app as the Flow site. The chain of a
request comes from its **host**: a configured Solana host → `solana`, every other host → `flow`. Plan:
`flovatar-kb/notes/solana-site-PLAN.md` (§2 option A, §3 UX). This page covers phase **F1** (the v2 shell on the Solana
host); reading/indexing, wallets, equip, market and builders come in later phases.

## Switches (`config/solana_site.php`)

| `.env` | Default | Meaning |
|---|---|---|
| `SOLANA_SITE_HOST` | empty | Solana host(s), comma separated (first = canonical). **Empty = no Solana host: every request is Flow and nothing changes.** |
| `SOLANA_SITE_URL` | `https://<first host>` | origin used for links from the Flow host to the Solana host |
| `SOLANA_SITE_FLOW_URL` | testnet → `https://testnet.flovatar.com`, else `https://flovatar.com` | origin used for links from the Solana host to the Flow host |
| `SOLANA_SITE_V2` | `true` | the Solana host always renders the v2 design (`SITE_V2_MODE` is ignored there) |
| `SOLANA_SITE_NOINDEX` | `true` | `<meta name="robots" content="noindex, nofollow">` + `X-Robots-Tag: noindex, nofollow` on every Solana-host response |
| `SOLANA_HOME_V2` | `false` | `false`: `/` of the Solana host stays the **Portal** (needs `PORTAL_ENABLED=true` + `PORTAL_HOST` = the Solana host); the Portal is also at `/portal`. `true`: `/` is the v2 homepage leading with the Portal, the Portal lives at `/portal` only |
| `SOLANA_SITE_FLOW_PILL` | `false` | also show the chain pill on the Flow host (changes the Flow pages; leave off until launch) |
| `SOLANA_FLOW_CROSSLINKS` | `false` | Flow host: "Moved to Solana →" on showroom cards, "On Solana: N items" on collection pages, chain pill (§Flow host: links to Solana) |
| `SOLANA_SITE_FLOW_ONLY` | see below | comma list of `Request::is()` patterns that only exist on Flow (replaces the default list) |

Default Flow-only list: `treasure-hunting`, `pack/login` (Dapper / Flow Wallet pack login), `fub-sale`, `land-sale`,
`fub-test`, `evm` (Flow EVM gallery), `pack-rewind*`, `terrakit/check*`.

After changing them: `php artisan config:cache && php artisan route:cache`, reload FPM (routes read `SOLANA_HOME_V2`).

Typical Solana deploy (F1, Portal still the home): `SOLANA_SITE_HOST=solana.flovatar.com`, `PORTAL_ENABLED=true`,
`PORTAL_HOST=solana.flovatar.com`. Switching the homepage (planned ~23 Dec 2026): `SOLANA_HOME_V2=true` + route cache.

## How it is wired

- `App\Support\Chain`: `current()`, `isSolana()`, `isFlow()`, `forHost()`, `cacheKey()` (Flow keys unchanged, Solana keys
  get `sol:`; used by the homepage picks), cross-chain URLs (`otherHomeUrl()`, `samePageOnFlow()`, `portalUrl()`).
  Console and static (headless) builds have no request → `flow`.
- `App\Http\Middleware\ChainContext` (global stack, right after `TrustProxies`, so the host is the forwarded one): sets
  the request attribute `chain` and adds the `X-Robots-Tag` on the Solana host. (This app still uses `App\Http\Kernel`,
  not the Laravel 11 `bootstrap/app.php` middleware API, so that is where it is registered.)
- `App\Http\Middleware\FlowOnlyOnSolana` (end of the `web` group): on the Solana host a Flow-only path renders
  `v2/flow-only` ("This feature lives on Flow" + a button to the same path and query on the Flow host); non-GET requests
  get `409 {"error":"flow_only","url":…}`.
- `SiteV2::active()` is `true` on the Solana host (`SOLANA_SITE_V2`); `SiteV2::bodyClass()` adds `chain-solana` there.
- Chain pill: `partials/v2/chain-pill.blade.php`, included by `partials/v2/navigation` between the nav list and the
  account menu (outside `ul.nav`, so it stays in the top bar on phones) and by the Asteroid Islands bar. See "Chain pill"
  below. Accent token `--v2-chain` (`_tokens`: Flow green `--v2-flow`, overridden to `--v2-solana` #9945FF under
  `.site-v2.chain-solana`).
- Homepage with `SOLANA_HOME_V2=true`: the `home` route + `home-v2` view; on the Solana host the hero and closing calls
  to action point at `/portal` and the Portal band (`partials/v2/home-portal`) follows the stage (only while the Portal
  is enabled).
- The Portal (`/portal`, a document of its own) carries the same navigation and footer on this host: `docs/PORTAL.md`
  § Site navigation (its own small stylesheet `css/portal-site.css`, no first-visit banner, how its step 1 and the
  navigation's wallet follow each other).
- noindex also in `layouts/guest` and `login` (`Chain::noindex()`). The Portal and the Solana Islands/FUB pages have their
  own documents and already carry `noindex` off mainnet; the header covers them on the Solana host in any case.

## Chain pill

The switch between the two sites: the Portal's porthole as a small animated icon + "Solana" (on the Flow host, when
`SOLANA_SITE_FLOW_PILL` / `SOLANA_FLOW_CROSSLINKS` show it: "Flow", with Flow green in place of magenta). Next to the
wallet button; on phones it stays in the top bar, and under 375 px (480 px in the Islands bar) only the porthole shows.

- Markup: a `<details>`; works without JS. Alpine only closes it on an outside click and on Esc (Esc hands the focus
  back to the pill). The `<summary>` carries the label for screen readers ("You are on Flovatar Solana. Go to the Flow
  side or visit the Portal"); the icon is `aria-hidden`.
- Menu: the title "You are on Flovatar **Solana**", then **Go to the Flow side** (always the Flow HOME page, a
  subpage may not exist there: `Chain::otherHomeUrl()`) and **Visit the Portal** (`Chain::portalUrl()`). On the Flow host: "Go to the Solana
  side" (always `<Solana site>/portal`, so it is obvious where it leads: Luca 16 Dec) + "Visit the Portal".
- Styles: `resources/scss/v2/_chain.scss` (pill + menu), `resources/scss/v2/_chain-porthole.scss` (the icon, a mixin
  shared with `sol-islands.scss`, whose pages don't load `v2.css`).

### The porthole icon: CSS, not the WebGL scene

The icon redraws the Portal's porthole (`resources/js/portal/porthole.js`, its three-ring `mini` picture) in plain CSS:
a black core with the lilac rim light on its upper left, three wavy rings (cyan closed, magenta arcs, cyan arcs; the
inner one the fastest), sparks spiralling in, the magenta halo. Hover, keyboard focus and the open menu "open" it as
the Portal page does when a destination is chosen: it grows, turns faster, glows more, and a second stream of sparks
joins.

Why not `porthole.js` on a tiny canvas: it would put a WebGL context and a 60 fps `requestAnimationFrame` loop on
every page of the site for a 28 px icon, plus the `portal-gl` chunk (26.5 KB, 10.2 KB gzipped) and a loader. The halo
that makes the scene read at that size also needs a canvas bigger than the pill (about 66 px for a 30 px porthole),
and the shader's rings are about one CSS pixel wide at 28 px. The CSS version costs:

| | |
|---|---|
| Script | none (no canvas, no WebGL context, no `requestAnimationFrame`) |
| Stylesheet | +6.8 KB / +1.9 KB gzipped in `v2.css`, the same in `sol-islands.css` (cached) |
| Page HTML | +0.4 KB (+0.1 KB gzipped) |
| Main thread | nothing per frame: 0 style recalculations in 5 s idle, hovered and with the menu open (Chrome, same as with the animations switched off) |
| GPU | five layers of about 30 px (three rings, two spark streams): roughly 80 KB of textures at 2x (estimate) |

How it stays that cheap, and what to keep when editing it:

- Every moving part is a `transform` / `rotate` / `opacity` animation on its own element, so the compositor runs it.
  The browser stops CSS animations by itself while the tab is hidden. Under `prefers-reduced-motion` there is no
  animation at all: one still picture, no sparks, no growth.
- The rings are mask images, generated by `node bin/chain-porthole-art.mjs` into
  `resources/scss/v2/_chain-porthole-art.scss` (do not edit that file; `tests/js/chain-porthole-art.test.mjs` fails when
  it is out of date). Same construction as the shader (closed inner ring, two tapered arcs for the others, two waves
  per edge), with wider bands and bigger waves so they read at icon size. The mixin keeps each image in one custom
  property, so it is in a stylesheet once.
- The extra spin of the "open" state is a second animation on each ring (`rotate`, which adds to `transform`), paused
  until hover / open: pausing keeps the angle, so the rings never jump. Do not move it to a wrapper element: Chrome
  runs an animated wrapper round animated children on the main thread (measured: a style recalculation on every
  frame while hovered).
- The icon has a fixed box (28 px; 26 px under 1024 px; 24 px under 375 px), so the bar never shifts.

## Wallet and sign-in (F3)

On the Solana host the v2 navigation has **"Connect Solana wallet"** instead of the Flow "Sign up / Connect wallet" and
the Flow account menu (`partials/v2/sol-wallet.blade.php`, column-0 `@if(Chain::isSolana())`, so the Flow host is
unchanged). The picker offers, in this order: the Solana account made with an **email code** (Privy embedded wallet, the
Portal's own package; only when `PORTAL_PRIVY_APP_ID` is set and `npm run portal:privy` has built
`public/js/portal-privy/`), the **detected wallets** (Wallet Standard: Phantom, Solflare, Backpack and any other Solana
wallet; the old injected providers as a fallback), then install / open-in-app links for the missing ones.

Connecting also **signs in** (Sign In With Solana, free, no transaction): `GET /api/v2/auth/nonce?address=` → the wallet
signs the message → `POST /api/v2/auth/login {address, signature}` → Laravel session. A refused signature leaves the
wallet connected but "not verified", and the account menu shows **"Verify wallet (free signature)"**. The message carries
only SIWS spec fields (Phantom refuses others): `<host[:port]> wants you to sign in with your Solana account:`, address,
statement, `URI` (page origin), `Version: 1`, `Chain ID` (cluster), `Nonce`, `Issued At`. The page checks the message
(host, origin, address, cluster, fields, age) before it asks the wallet to sign. Server (`App\Support\SolanaLogin`):
nonce in the session, bound to address + origin, single-use, `SOLANA_WALLET_LOGIN_TTL` (600 s); ed25519 check with
sodium. The same sign-in also opens the FUB studio session (`solfub.wallet`).

`/api/v2/auth/*` on the Solana host = SIWS (`Api\V2\SolanaAuthController`); on the Flow host the FCL login is unchanged.
`me` → `{chain: 'solana', authenticated, address}`. A Flow login never counts as a Solana login and vice versa.

Users: additive migration `2026_12_07_400001_add_chain_to_users` → `users.chain` (NULL = Flow, `solana`) and
`users.sol_address` (unique, `utf8mb4_bin` on MySQL: base58 is case-sensitive). `users.email` of a Solana user is
`sol:` + sha256(address), never a Flow address. Until the migration runs, login answers 503.

### `window.FlovatarWallet` (one API for every Solana-host page)

`public/js/sol-wallet.js` (`resources/js/sol-wallet`, loaded by the layout on the Solana host only, before app.js):

| | |
|---|---|
| `connect(id?, {signIn = true})` | no id: opens the picker, resolves with the address once signed in (rejects when the picker is closed) |
| `disconnect()` | wallet + server session |
| `address`, `signedIn`, `walletName`, `snapshot()` | state; `on('change', cb)` and the window event `sol-wallet-change` |
| `signIn()` | SIWS again |
| `signMessage(textOrBytes)` | → `Uint8Array(64)` |
| `signTransaction(tx)` | → signed wire bytes, nothing sent |
| `signAndSend(tx)` | the wallet signs, the server relay `/sol/api/send` broadcasts, the page polls `/sol/api/rpc` until `confirmed` → signature |
| `explorerTx(sig)`, `explorerAddress(a)` | links for the site cluster |

`tx` = wire bytes, a web3.js `VersionedTransaction`/`Transaction` or base64. Sending goes through the site's server
relay only (W2's `routes/solana-site.php`, needs `SOLANA_SITE_DATA`; the server's keyed RPC never reaches the browser):
public RPCs rate-limit browsers and a "Too many requests" there could hide a transaction that DID land. When the relay
answer is lost (network, 429, 5xx) the page looks up the transaction's own signature before reporting a failure, so a
landed transaction is never shown as failed; a 422 (guard / preflight refusal) means nothing was sent. Without the relay
(`window.SOL_WALLET.relay = null`) `signAndSend` refuses; `signTransaction` still works (Islands / FUB / market use their
own relays). The relay only accepts flovatar-program / mpl-core transactions (`App\Chain\Solana\TxGuard`). Plain v0
without lookup tables, max 1232 bytes (Privy/Phantom social accounts refuse ALTs). On this host `fcl.authenticate()`
(buttons shared with the Flow site) opens the Solana picker with a note instead of a Flow wallet.

| `.env` | Default | |
|---|---|---|
| `SOLANA_WALLET_CLUSTER` | `SOLANA_FUB_CLUSTER`, else `devnet` | SIWS Chain ID + the cluster wallets sign for |
| `SOLANA_WALLET_RPC` | public endpoint of the cluster | public URL handed to the bundle (never a keyed URL); transactions do NOT go through it |
| `SOLANA_WALLET_LOGIN_TTL` | `600` | seconds a sign-in message is valid |
| `SOLANA_WALLET_EMAIL` | `true` | offer the email account when the Privy package is built |
| `SOLANA_SITE_BANNER` | empty | test deploys (`APP_BANNER` set): banner text on the Solana host; empty = "TESTNET - Solana <cluster>, …" |

Footer on the Solana host: "Powered by Solana", works with Phantom / Solflare / Backpack / email sign-in.

### Wallet QA without Phantom

`tests/e2e/sol-wallet-qa-wallet.js` registers a Wallet Standard test wallet ("QA Wallet") with a throwaway Ed25519 key
made by WebCrypto in the tab: inject it before the page scripts (CDP `Page.addScriptToEvaluateOnNewDocument`,
Playwright `addInitScript`) or paste it in the console. It runs the real path (picker → connect → SIWS checked by the
server → session) and signs transactions for real (fund its address with devnet SOL first). `window.__qaWallet.reject =
true` refuses the next signature. `?mock=1` (never on mainnet) turns the email entry into a demo account that signs with
a throwaway browser key, so email → code (any 6 digits except 000000) → SIWS → session runs without Privy.
Local serve: `php -S` with `SOLANA_SITE_HOST=127.0.0.1` (127.0.0.1 = Solana host, localhost = Flow host) and a DB with
the users migrations.

### Account menu (like the Flow v2 bar on testnet)

`partials/v2/sol-wallet.blade.php` renders the Flow v2 `.user-menu` skeleton on the Solana host (same classes, so the same
look): avatar button (`.menu-opener` + `icon-user`, status dot) AFTER the chain pill, outside the burger list; `.menu-drop`
with `dl.user-info` (Wallet short + Copy, Signed in with Phantom / Solflare / Backpack / Email (Solana account), Status +
Verify when not verified, Balance: SOL, ĐUST and on test clusters the other test mint(s) as "ĐUST (market/FUB test
mint)") and `ul.sub-nav` (My collection, My transactions [SOLANA_SITE_DATA], Wallet, Add SOL, View on Solana explorer,
Logout with the arrow icon). Opens on hover (desktop, like Flow) and on click / tap / Enter (`.is-open`); Esc and outside
click close it; closed = `visibility: hidden` (out of the tab order). Balances: `getBalance` + `getTokenAccountsByOwner`
(Token-2022, jsonParsed) through the `/sol/rpc` proxy when the menu opens (20 s cache). Disconnected = the old "Connect
Solana wallet" button. Boot data: `window.SOL_WALLET.kit` (`App\Chain\Solana\WalletKit::boot()`: funding mode, ĐUST mints,
page / relay / faucet routes). Flow host byte-identical (feature test `SolanaAccountMenuTest`).

### Add SOL (`SOLANA_WALLET_FUNDING`, default `auto`)

One dialog (`data-sol-wallet="fund"`), opened from the menu, the /wallet page, `FlovatarWallet.addSol({needed, lamports,
reason})`, and automatically offered as an **"Add SOL" button next to any "Not enough SOL…" message** on the host
(`watchNoSol` in `resources/js/sol-wallet/index.js`: one observer, the pages' tx code untouched; not on the Portal page,
which has its own step). Mode (`WalletKit::fundingMode`) → action per wallet kind (`fund.mjs fundingAction`):

| cluster / config | email account (Privy) | Phantom / Solflare / Backpack |
|---|---|---|
| mainnet + `PORTAL_PRIVY_APP_ID` + `PORTAL_PRIVY_FUNDING=true` (`privy`) | Privy `fundWallet` (card / Apple Pay / exchange), amount = need + 0.01 or 0.05 SOL | address + QR + "use your wallet app's Buy button" |
| mainnet without Privy funding (`manual`) | address + QR + exchange hint | same + wallet-app hint |
| devnet (`faucet`) | "Get 0.05 test SOL (free)" + address + faucet.solana.com, labelled "Test network: free test SOL. On mainnet this opens card / Apple Pay purchase." | same |
| `off` | no menu entry, no dialog | — |

Privy's onramps only fund a Privy-authenticated user's wallet and only deliver real (mainnet) tokens: Stripe's onramp
"does not support testnets, even in sandbox", MoonPay "onramps cannot deliver testnet tokens"; `useFundWallet` (used by
`resources/portal-privy`) is marked deprecated in @privy-io/react-auth 3.52 in favour of `useDepositFunds` and does not
surface the Stripe onramp — MoonPay / Coinbase card + exchange only. Dashboard: Funding page → enable card onramps
(+ exchange), Apple Pay via Stripe needs the domain whitelisted by Privy support.

Devnet faucet = `POST /sol/api/faucet` (`App\Chain\Solana\WalletFaucet`; the Portal service's `/portal-api/faucet` only
serves Portal crossing jobs): signed-in wallet's own address only, devnet only (config + genesis hash), adds the asked
amount (≤ 0.1 SOL per drop, nothing for a wallet holding ≥ 1 SOL), 3 drops / address, 6 / IP, 1 SOL total per 24 h.
Paid from `SOLANA_WALLET_FAUCET_KEY_FILE` (solana-keygen JSON, readable by PHP, NOT the relayer) — the public devnet RPC
answers `410 The RPC faucet is closed on this cluster`, so without a funded key the dialog says "tap is empty, use
faucet.solana.com".

### Wallet page (`/wallet`, `SOLANA_WALLET_PAGE`, default on)

`routes/solana-wallet.php` (Solana host(s) only), `WalletController`, view `sol-wallet/page.blade.php`, script
`js/sol-wallet-page.js` (`resources/js/sol-wallet/page.js`, web3.js lazy). Signed-in only (anonymous / unverified: a
connect / verify panel; `no-store`). Shows address + QR (`GET /sol/api/qr/{address}.svg`, chillerlan/php-qrcode) + Copy,
SOL, every ĐUST mint, other SPL / Token-2022 tokens (mint, amount, program, NFT flag), item counts by kind
(`/sol/api/wallet/{address}`, SOLANA_SITE_DATA) linking to the collection, and actions Add SOL, Send SOL, Send ĐUST,
Export private key (email account only: Privy's own export screen). Sends: form → review (recipient check, balance, fee,
the recipient's ĐUST account rent when it has none, simulation via `POST /sol/api/wallet/simulate`) → "Confirm and sign"
→ `FlovatarWallet.signAndSend` (send.mjs) with the wallet relay `POST /sol/api/wallet/send`.
`App\Chain\Solana\WalletSendGuard` (relay + simulation) accepts ONLY: one signer; System Transfer from the signer;
Token-2022 TransferChecked of an allowed ĐUST mint with the signer as authority; Associated Token CreateIdempotent paid
by the signer for that mint next to its transfer; ComputeBudget limit / price; Phantom's Lighthouse. Everything else 422.
The general relays (`/sol/api/send`, `/sol/rpc`) are unchanged.

## Between the hosts (F6)

`config/solana_nav.php`, `App\Support\CrossChain`, all inert without `SOLANA_SITE_HOST`:

- **Deep links** (`CrossChainRedirect`, global middleware before routing): an item / collection / transactions URL whose
  last segment is the OTHER chain's address format (a `0x…` Flow address on the Solana host, a base58 Solana public key
  on the Flow host) answers **302 to the same path + query on the other host** (item ids are the same on both chains).
  GET/HEAD only; paths in `solana_nav.address_paths`; `SOLANA_SITE_REDIRECTS=false` turns it off. Names (`/collection/luca`)
  and own-chain addresses are never redirected. Set `SOLANA_SITE_URL` when the Solana origin is not `https://<host>`.
  With W2's data pages on (`SOLANA_SITE_DATA`), item pages of the Solana host are not redirected (they show any item by
  id with its chain badge); collections / transactions still are.
- **Items that moved** (`CrossChain::movedItemUrl`, with `SOLANA_SITE_DATA` on): a Flow-host item page
  (`/flovatars|flobots|components/{id}` with or without the owner segment) of an item whose Solana asset exists and is not
  burnt (`App\Chain\CrossChainMap::chainOf`, the `sol_assets` index, no RPC call per view) answers 302 to its Solana item
  page (`CrossChainMap::itemUrl`, query kept). Sub-pages (`/download/…`, `/twitter`, `/json/…`) stay. Static (headless)
  item pages served by the Worker are not affected until they are rebuilt; the Solana host never sends an item back.
- **Canonical**: Solana-host pages get the same path on the Flow site (`SOLANA_SITE_CANONICAL=flow`, until the public
  launch) or on themselves (`self`). Item pages call `CrossChain::setCanonical($url)` with the host where the item lives
  now. The Flow host's canonical is untouched.
- **First-visit banner** (`partials/v2/chain-welcome`, `SOLANA_SITE_WELCOME`): a floating card at the bottom ("You're on
  Flovatar Solana…", Portal + Flow site links), hidden in the markup and shown by JS until "Got it"
  (`localStorage['flovatar.sol-welcome.v1']`), so edge-cached pages are the same for everyone.
- **Islands + FUB in the v2 navigation** of the Solana host: one entry ("Islands", or "FUB" when only FUB is served)
  with Asteroid belt / Terraform (`/builder/asteroid`, the Islands builder v2: docs/SOLANA-ISLANDS.md §Builder; the
  only Flow-only-list path this host serves itself, `Chain::servedOnSolana`) / Universe Builder / FUB studio, shown only when those pages are served on this host
  (`SOLANA_ISLANDS` + `SOLANA_ISLANDS_HOST`, `SolFub::active()` + `SOLANA_FUB_HOST`); the Flow islands entry is hidden on
  the Solana host. Footer links too. The FUB pages already use the site layout (v2 bar, wallet, pill). The Islands pages
  keep their own document and get "← Flovatar" (site home), the chain pill and the first-visit banner when their host is
  the Solana site host (styles in `sol-islands.scss`).
- **One wallet for Islands + FUB** (on the Solana site host): `window.FlovatarWallet` is their only wallet. FUB
  (`resources/js/solfub`, site layout): "Connect" opens the site picker, the studio sign-in is the site SIWS (the server
  sets the FUB studio session in the same login, `SolanaLogin::verify`), transactions are signed with
  `FlovatarWallet.signTransaction` and broadcast by FUB as before. Islands (`resources/js/sol-islands`, own document):
  the layout also loads the wallet bundle + `css/sol-wallet-islands.css` (v2 tokens + the picker only) and the site
  picker; the islands "Connect" button opens it, the account sheet only shows the connected account; transactions are
  signed by the site wallet and relayed by `/islands/api/send`. Demo pages (`?mock=1`) and an Islands / FUB host that is
  not the Solana site host keep their own wallets (unchanged).

## Copy on the Solana host

Every user-visible Flow / Dapper / Blocto / FCL string on pages the Solana host serves is chain-aware (column-0
`@if(Chain::isSolana())`, Flow bytes unchanged): get-started (wallet + "get SOL and ĐUST" tabs, "Built on" intro, CTAs),
the ĐUST page (Solana token first), the homepage wallet card (Connect Solana wallet), nav/footer Marketplace → `/market`
when the Solana market is served here (and "Get ĐUST"), the Flow account set-up / maintenance / Flow-Dapper chooser
modals (not rendered on Solana), `/login` (Sign In With Solana page, `?next=`), the env banner (Solana cluster). Pages
that mint or sell on Flow answer "This feature lives on Flow" with a note: Builders (`/builder*`, `/flobot/builder*`,
`/builder-psyche`; "Building on Solana is coming, bring items over with the Portal"), packs (`/pack*`, `/sportpacks`), the
Flow marketplace (`/marketplace*`, link to `/market` when served), the 2022 FUB sale (`/fub`, unless the Solana FUB pages
are served here) and `/transactions`. A Solana page registered on one of those paths (host-bound route or a `sol.` /
`sol-` route name, e.g. future Solana builders) wins over the list. Flow-chain stealth features (passkey, ĐUST market,
quests, swap, TerraKit, Flow islands / FUB, rewind) are never shown on the Solana host (`Stealth::visible`).

## SEO: robots.txt + sitemap.xml (Solana host)

`App\Http\Controllers\SolanaSeoController`, host-bound routes (the Flow host keeps `public/robots.txt` and the headless
sitemap). While `SOLANA_SITE_NOINDEX` is on: `robots.txt` = allow all, no sitemap (crawlers must fetch pages to see the
noindex), `/sitemap.xml` 404. After: `Sitemap:` line + a sitemap of `solana_nav.sitemap` pages (minus Flow-only paths,
plus `/islands`, `/fub`, `/market` when served on this host). **Owner step:** the web server serves a static
`public/robots.txt` before PHP, so on the Solana host nginx needs `location = /robots.txt { try_files /index.php?$query_string; }`
(or equivalent) for the per-host file to be used. The static (headless) build renders the Flow frontend only
(`HEADLESS_FRONTEND_URL` host): checked with the Solana host configured, the built shells and sitemap are identical.
Once the site is public (noindex off) and `SOLANA_SITE_DATA` is on, the sitemap also lists `/rankings`, `/transactions`
and the item page of every live Solana asset (`sol_assets`, kinds with a Solana item page, max 40,000), and item pages
on both hosts get `<link rel="alternate" href="…">` to the same item on the other host (`CrossChain::alternateUrl`;
`/flovatars|flobots|components/{id}[/{owner}]`). While noindex is on neither host changes.

## Solana home, ĐUST, rankings, activity (`SOLANA_SITE_DATA`)

`App\Support\SolanaData` reads W2's index (`sol_assets`, `sol_events`) and, for ĐUST amounts only, the server RPC
(`getTokenSupply`, `getTokenAccountsByOwner`, `getTokenLargestAccounts`; the keyed URL stays on the server). Cached
(`SOLANA_SITE_DATA_TTL`, 60 s; rankings 5–10 min). Every read degrades to an empty state. Config: `config/solana_dust.php`.

- **Homepage** (Solana host, `SOLANA_HOME_V2`): section "Flovatar on Solana" after the Portal band
  (`partials/v2/home-solana`): Flovatars / Flobits on Solana, arrivals through the Portal (`claim` events), ĐUST supply,
  the featured Flovatar (one of the 12 rarest by Flow rarity score, a different one each UTC day, preferring ones with
  art), the latest 8 arrivals, a Portal call to action and links to ĐUST / rankings / activity. A Flobit arrival shows its
  template's art (`Art::templateImage`); one whose template has no art (test runs) is skipped (Luca 16 Dec).
- **Stage** (Solana host, Luca 16 Dec): the same Flovatars as flovatar.com. `HomeController::v2Picks` reads the Flow
  mainnet catalog (`SOLANA_CHAIN_FLOW_SCHEMA`, never this DB's testnet Flovatars that share the ids) and the art comes
  through this host, `/sol/image/flow-nobg/{id}.svg` (fetched from `SOLANA_CHAIN_ART_HOST`, kept a day; same origin so
  the stage can read the layers).
- **Asteroid Islands promo** (Solana host with the islands, right under the stage; `partials/v2/home-islands`,
  `App\Support\SolanaIslandsHome`, Luca 16 Dec): copy, live counts (islands, residents) and up to three showcase islands
  from the belt manifest (most residents first; `/islands/{serial}/scene.svg?v=<art key>`), "Explore the belt" and
  "Terraform yours". Cached 5 min; chain down = copy and buttons only.
- **ĐUST page** (`/dust`, `sol-w1/dust-panel`, `js/sol-dust.js`): for the connected site wallet, the ĐUST balance, the
  drip waiting for each of its Flovatars and the per-day rate. Rule = the builders program (`claim_drip`, P1 spec v1.1;
  FlovatarInbox): claimable when more than one day passed since the start; amount = days × (3 + rarityScore) × 0.91447,
  rarityScore from the `rare` / `epic` / `legendary` attributes. Start (v1.1, as the program takes it): the later of the
  `last_drip` attribute (0 = 2023-07-07 22:21:55 UTC) and the drip-start registry entry (`["dripstart", u16 LE id /
  2500]`, 16-byte header + 2,500 u32 Unix starts, admin-seeded from Flow `lastClaimedDust`), else the registry entry,
  else `BuilderConfig.drip_unknown_start`; none of them → "Starts after the drip upgrade". Spec v1.2: the start is
  never before the distribution start (review M-2), `last_drip` counts only as a u32, and a claim bigger than what's
  left of the day's cap pays the whole days that fit: after a claim the page reads the `DripClaimed` event of the tx
  (`GET /sol/api/drip-claimed/{signature}`, server-side getTransaction, only data logged by the builders program
  itself) and says "Paid N of M days" when the cap cut it short; `DripCapReached` / `NothingToClaim` get plain
  messages. The registry and
  `drip_unknown_start` are read from the builders program only with `SOLANA_BUILDERS` (`SolanaData::dripStarts`,
  cached 60 s; checked against P1's localnet: chunk PDAs = its `public.json`). **Claim** button only with
  `SOLANA_BUILDERS=true` (`SOLANA_BUILDERS_PROGRAM`, default the devnet builders id BuwUz…): the page reads the program's
  Config (ĐUST mint) and a blockhash through `/sol/api/rpc`, builds `[CU limit 200k, idempotent owner ATA (Token-2022),
  claim_drip(id)]` (plain v0, no ALT, `resources/js/sol-dust/claim.mjs`; v1.1 account `drip_start_chunk` after
  `flovatar_collection`) and sends it with `FlovatarWallet.signAndSend` (server relay; the relay's allowlist must include
  the builders program). Localnet simulation (8 Dec): passes every account check and stops at NothingToClaim for a
  Flovatar claimed minutes before. JSON: `GET /sol/api/dust/{address}`.
- **Rankings** (`/rankings`): rarest Flovatars on Solana, wallets with the most Flovatars (worn / listed items not
  counted), largest ĐUST holders (token account owners; program vaults can appear).
- **Activity** (`/transactions`, `/transactions/{solana address}`): from `sol_events` (events whose new owner is the
  address + events of the items it holds), newest first, 50 per page; `/transactions` = address search + latest
  arrivals; a `0x…` address goes to the Flow site. With the data pages on, these replace the "lives on Flow" note.
- Nav (ĐUST menu) and footer get Rankings / Activity on the Solana host with the data pages on.

## Past history: `sol:backfill --events`

The webhook only sees what happens after it is set up. `php artisan sol:backfill --events` (run the plain
`sol:backfill` first, so the items are known) walks `getSignaturesForAddress` of the flovatar program and of every
configured collection, reads each transaction (`getTransaction`, json) and writes sol_events rows with
`source = backfill` (`App\Chain\Solana\EventBackfill`):

- Anchor events of the flovatar program: `Minted` (asset, owner, kind, Flow id; type `claim` in a Portal claim,
  `open_pack` in a pack opening), `PackOpened`, `Equipped` (owner = the host's equip PDA, or the wallet it returned to),
  `Claimed[Attested]` without a mint = a ĐUST crossing (`dust_claim`, no asset, owner = recipient).
- mpl-core instructions, outer and inner: `TransferV1` (new owner = account 4; type from the logs: `buy`, `list`,
  `delist`, `edit` for Tensor, else `transfer`), `BurnV1`, `CreateV2` in one of our collections. Items that are not
  ours are skipped; current state (sol_assets) is never touched.
- Idempotent (unique (signature, asset, type); a signature already in sol_events is not read again). Resumable: cursor
  per address in `sol_backfill_cursors` (`before` = oldest read, `newest`, `done`); the walk back resumes after every
  page; once complete, a run reads only what came after `newest`. Rate-limited: `--rate=8` calls/s, `--max-pages=20`
  pages of `--page=1000` signatures per run; 429 / network errors retried with backoff (1, 2, 4, 8 s).
- Devnet run (8 Dec, read-only): 471 signatures → 267 transactions read → 179 events (106 claims, 13 equip, 13
  unequip, 11 ĐUST crossings, 10 list, 6 buy, 3 delist, 10 transfers, 7 burns); a second run: 6 calls, 0 rows.
- Tests: `tests/Feature/SolanaEventBackfillTest.php` on recorded devnet answers (`tests/Fixtures/sol-events.json`).

## Packs (`/pack`, `config/solana_packs.php`)

With the data pages on (and `SOLANA_SITE_PACKS`, default true), `/pack` on the Solana host is the Solana packs page
(`sol-w1/packs`, `js/sol-packs.js`; `/pack/buy`, `/pack/dust/buy` redirect there) instead of the Flow pack pages'
"lives on Flow" note. The Flow host keeps its pack routes.

- **Your packs**: the connected wallet's sealed packs (`GET /sol/api/packs/{address}`, read model kind `pack`).
- **Open**: `GET /sol/api/pack-open/{id}` fetches the salt + contents the Portal service keeps for every crossed pack
  (`SOLANA_PACKS_PORTAL_API`/pack/{id}, served once the pack asset exists) and checks them against the pack's on-chain
  `contents` attribute (sha256(salt · n · (flow_id u64 LE, template u64 LE)×n)) before answering; mismatch → 409, no
  contents → 404, Portal down → 503. The page builds `open_pack(pack_id, items, salt)` of the flovatar program (plain
  v0, no ALT; CU limit = the claim service's formula: ceil1000(1.2 × (32k + 28k × n)) + 1,800 per PDA bump retry) and
  sends it with `FlovatarWallet.signAndSend` (relay allowlist: flovatar program + mpl-core, already allowed). The owner
  signs; the pack is burned and its Flobits minted to the owner; the page shows them. Devnet check (8 Dec): the real
  pack #16355 transaction **simulated OK** on devnet (118,405 CU of 145,250, 643 bytes; nothing signed or sent).
- **Buy packs** (only `SOLANA_BUILDERS=true`): `GET /sol/api/pack-sales` reads the builders program's PackSale accounts
  (`["psale", id u32 LE]`, ids from `SOLANA_PACK_SALES`: price in SOL or ĐUST, paused, reservation key, sold) and the
  packs each holds (Core assets owned by the sale PDA via getProgramAccounts, kept only when the address is the pack PDA
  `["asset",5,id]`), plus the Config's treasury and ĐUST mint. "Buy" sends `buy_pack(sale_id, pack_id, max_price =
  the price shown, expiry 0)`; a raised price makes the program refuse (PriceTooHigh) and nothing is charged. Sales with a
  reservation key (`sale.signer`, P1 review L-5) are sold through the site's reservation backend when it holds that key
  (`SOLANA_PACK_RESERVATION_KEY_FILE`: Solana keypair JSON, mode 0600, outside the repo; refused when group/world
  readable or when its halves don't match): `POST /sol/api/pack-reserve {sale_id}` (web session + CSRF, signed-in Solana
  wallet only, 10/min per IP) re-reads the sale, picks a random pack nobody else holds a reservation on (CSPRNG; one
  open reservation per buyer and sale, the same answer until it expires) and returns `{pack_id, expiry, epoch, signer,
  signature}` — ed25519 over `"FLVPACK1" ‖ program ‖ sale_id u32 ‖ pack_id u64 ‖ buyer ‖ expiry i64` plus `‖ epoch u32`
  when the sale account has the v1.2 epoch (a set_pack_sale / withdraw voids outstanding reservations). The page
  rebuilds the message from its own fields and sends `[CU, Ed25519 verify (inline), buy_pack(…, expiry)]`. Expiry =
  now + `SOLANA_PACK_RESERVATION_TTL` (default 300 s). Without the key, or when the sale's signer is another key, the
  reserved sale's button stays off (`reservable` in `/sol/api/pack-sales`). End-to-end on a private v1.2 localnet (P1
  b990109, 8 Dec): sale 1's signer set to the site key, the site's reservation + the page's transaction (856 B) SENT
  and the pack moved to the buyer; the same reservation by another wallet is refused (Ed25519 precompile) and an old
  reservation after a `set_pack_sale` (epoch bump) fails with `BadReservation`. The relay must allow the builders
  program (W2's allowlist) before a buy can be sent. Localnet simulation (8 Dec, private chain on port 8960): the
  page's buy_pack passes every account check (a wrong treasury fails `WrongTreasury`) and stops at PackNotForSale for
  the smoke pack that was already sold; no unsold pack was left to buy.
- Tests: `tests/Feature/SolanaPacksTest.php`, `node --test tests/js/sol-packs.test.mjs` (data layouts, account order vs
  the IDLs when `~/work/fs-builders` is present, PDAs of devnet pack #16355 and localnet sale 1).

## Twitter/X profile picture + meme maker (Solana host)

- `GET /flovatars/{id}/{solana address}/twitter` (`SolanaTwitterController`, data pages on): same OAuth flow as the Flow
  route (which only takes `0x…` addresses); the Flovatar must belong to that address on a **fresh** chain read; the
  picture = the Flovatar as it looks on Solana (Flow face + its Solana Flobits, `Art::flovatarSvg`) rasterized to a
  400 px PNG (resvg, `render.resvg`); back to the Solana item page. Item pages can link it (W2's views).
- `/meme-maker` works on the Solana host (no Flow call on load); its "Connect Wallet" now opens the site wallet and
  "Add Flovatar" lists the connected wallet's Flovatars on Solana (`/sol/api/wallet/{address}`; images = the
  Flovatar face without background, Flow-side art). Flow host page unchanged.

## Flow host: links to Solana (`SOLANA_FLOW_CROSSLINKS`, default off)

Plan §3 on the Flow side. Off = the Flow host is byte-identical (FlowCrosslinksTest + cross-tree check of 13 Flow pages,
old and v2 design). On (and a Solana host configured), on the Flow host only:

- **Showroom cards** (`/showroom*`, `/explore`): cards of items that crossed get a purple "Moved to Solana →" badge and
  link to the Solana item page. The page script (`partials/flow-crosslinks`, inline, no bundle) batches the ids it sees
  into `GET /api/crosslinks/moved?kind=…&ids=…` (≤ 200 ids, 120/min): one `sol_assets` query (live, not burnt), no RPC.
- **Flow collection page** (`/collection/{0x…}`, also headless shells): "On Solana: N items" with a link per Solana
  wallet the Flow address sent items to through the Portal: `GET /api/crosslinks/linked/{0x…}` (30/min) reads the
  Portal service (`SOLANA_PACKS_PORTAL_API` `/history?flow=` + `/job/{id}`: sender → `solanaAddress`, crossings past the
  lock; newest 8 crossings, cached 10 min) and counts the live items each wallet holds now in `sol_assets`. Link =
  that wallet's Solana collection with `?flow=0x…` (W2's "Still on Flow" box). Portal down → no box.
- **Chain pill** on the Flow host (same as `SOLANA_SITE_FLOW_PILL`; v2 navigation only).

Needs the `sol_assets` index on the Flow host's DB (shared DB with the Solana site, or `sol:backfill` + the webhook
there). Checked locally against the devnet index + the real devnet Portal (Flow `0x27407eda8e2bb47c` → 3 Solana
wallets, 56 items).

## RPC proxy (`POST /sol/rpc`, `config/solana_rpc_proxy.php`)

No page on the Solana host calls a public Solana RPC from the browser: `api.devnet.solana.com` answers **429** to home
IPs (the FUB studio then showed "Could not read your vouchers and islands", Đ0, no refill). Browser-side `web3.js`
`Connection`s point at `POST /sol/rpc` on the page origin (`App\Http\Controllers\Solana\RpcProxyController`), which
forwards to the server's RPC (`SolanaRpc`: `SOLANA_CHAIN_RPC_URL` / Helius key file; the keyed URL never reaches the
browser, a response or a log line). The answer is the upstream JSON-RPC envelope byte for byte.

- **Where:** every Solana host (`SOLANA_SITE_HOST`, `SOLANA_FUB_HOST` while the FUB is active, `SOLANA_ISLANDS_HOST`);
  `SOLANA_RPC_PROXY=false` removes it. Stateless (no session cookie, no CSRF). The Flow host has no such route.
- **Methods** (`App\Chain\Solana\RpcProxy`, params rebuilt from known keys only): `getGenesisHash`, `getLatestBlockhash`,
  `getMinimumBalanceForRentExemption`, `getFeeForMessage`, `getBalance`, `getAccountInfo`, `getMultipleAccounts` (≤ 100),
  `getProgramAccounts` (1–4 filters with ≥ 1 memcmp; only the site's programs — flovatar instances, builders, FUB,
  islands — or mpl-core with a memcmp that pins a 32-byte key such as the owner), `getTokenAccountsByOwner` (mint or a
  token program), `getSignatureStatuses` (≤ 256), `getSignaturesForAddress` (limit ≤ 1000), `getTransaction`,
  `simulateTransaction` and `sendTransaction`. Everything else = JSON-RPC `-32601`.
- **Transactions** (base64 only): `App\Chain\Solana\TxGuard` with `RpcProxy::programs()` = the relay's programs
  (`ApiController::relayPrograms()`: flovatar instances, mpl-core, builders + TCMP when on) + FUB + islands; helpers
  Token-2022, Associated Token, System (+ Ed25519 where the builders allow it) + ComputeBudget; at least one non-helper
  instruction, no lookup table, ≤ 1,232 B. `sendTransaction` also needs valid signatures; `simulateTransaction` takes the
  page's unsigned txs (`sigVerify: false`).
- **Limits:** body ≤ 32 KB (413), batch ≤ 10 (400), throttle `SOLANA_RPC_PROXY_READS_PER_MINUTE` (600) per IP on the
  route, `SOLANA_RPC_PROXY_SENDS_PER_MINUTE` (30) sends per IP (JSON-RPC `-32429`, HTTP 429: web3.js backs off and
  retries). Upstream 429 → 429, unreachable → 503 `-32005`. No WebSocket: pages poll `getSignatureStatuses`.
- **FUB:** `window.SOLFUB.rpc` = `/sol/rpc` on devnet (`SolFub::browserRpc()`, `resources/js/solfub/chain.mjs`
  `resolveRpcUrl`), even when `SOLANA_FUB_RPC` still names the public endpoint; `SOLANA_FUB_RPC_PROXY=false` or a localnet
  cluster hands the page `SOLANA_FUB_RPC` again. Islands / asteroid / belt already use `/islands/api/rpc|send`, the
  market `/market/api/*`, the wallet + builders `/sol/api/rpc|send` (unchanged).
- Tests: `tests/Feature/SolanaRpcProxyTest.php`, `tests/js/solfub-rpc-proxy.test.mjs`.

## Sending: slow wallets (`resources/js/sol-wallet/send.mjs`, `App\Chain\Solana\SendRelay`)

**Why Phantom was slow** (measured 7 Dec 2026 with the real Phantom 26.45 extension, KB
`notes/phantom-slow-investigation.md`): on devnet Phantom calls the PUBLIC `api.devnet.solana.com` from the user's browser
(on mainnet it uses its own `solana-mainnet.phantom.app` proxy). When that endpoint rate-limits the user's IP (HTTP 429 —
it does for the owner's home IP), Phantom retries with back-off: (a) BEFORE opening the window, a `simulateTransaction` it
uses to price its own priority fee — only when the tx has no `SetComputeUnitPrice` (~27 s of retries); (b) in the window,
`getFeeForMessage` for the "Network fee" line (Confirm disabled ~8 s). Devnet also makes a block every ~245 ms, so a
blockhash lives only ~37 s (mainnet ~60 s): 27 + 8 s of Phantom + reading time = expired. Privy has neither delay.
`signAndSendTransaction` is NOT a way out: Phantom then sends through the same 429ing endpoint ("Unexpected error"
after approving, nothing landed); with a clean IP both methods take ~1 s.

Every browser-wallet flow of the host goes through ONE helper, `signSendConfirm` (tests `tests/js/sol-send.test.mjs`):

1. The blockhash is fetched (`confirmed`, `lastValidBlockHeight` kept) IMMEDIATELY before the wallet is asked; a prebuilt
   single-signer tx gets it patched into its message (`withBlockhash`), builders pass `build({blockhash})`.
2. OUR compute-unit price: `ensurePriorityFee` appends `SetComputeUnitPrice(PRIORITY_FEE_MICROLAMPORTS = 10,000)` as the
   LAST instruction of any unsigned tx without one (ComputeBudget key appended to the read-only keys when missing, no
   existing index moves; skipped for lookup tables, signed bytes, > 1232 bytes). Phantom then skips its fee estimate,
   opens in < 0.1 s and signs our bytes unchanged (no Lighthouse / ComputeBudget of its own). The FUB refill builds it in
   (`buildRefillTx`) so its exact-bytes check matches. Cost ≈ 0.000002 SOL per 200k CU.
3. ONE wallet request (owner's decision: asking again only repeats the wait). If the wallet returns after the blockhash
   can't land any more (≤ 10 blocks left, or past `lastValidBlockHeight`), nothing is sent; once that is provable (block
   height past `lastValidBlockHeight` + no status for its signature, history searched) the user reads one message —
   "<Wallet> took longer than the network allows (a Solana transaction is only valid for under a minute), so it expired.
   Nothing was charged: try again." (`TxExpiredError`, `slow = true`); the page's own button starts over. A signature that
   turned up (a wallet that broadcast it itself) is confirmed instead: never a double execution.
4. Broadcast through the page's relay with `skipPreflight` (the page simulated before the wallet), then the SAME signed
   bytes again every ~2 s until confirmed / failed on chain / provably expired → `TxExpiredError` "expired before it
   landed. Nothing was charged". Re-broadcasting the same bytes is not a new user action.

Users: `FlovatarWallet.signAndSend(txOrBuilder, {relay, onStatus, onSent, check})` (default relay `/sol/api`: builders
`sol-site/client.mjs run`, equip/gift, drip, packs, ĐUST claim), asteroid builder terraform (islands relay) + pack opening,
Islands pages (`sol-islands` site adapter, islands relay), market (`sendWithSiteWallet` + market relay), FUB studio
(`chain.sendWithWallet` over `/sol/rpc`) and the FUB refill (`approveRefill`: builds per blockhash, the exact-bytes /
wallet-guard check on what was signed; an expired refill keeps its pinned plan so "Burn" works again; landed-but-not-
credited keeps "Credit again"). Asteroid: a "not confirmed in time" answer is checked against the chain (it may have
landed) before it is reported; the sign button reads "Try again" after an error and rebuilds.

Server (`SendRelay`): `/sol/api/send`, `/islands/api/send`, `/market/api/send` send with `skipPreflight` (page's
`skipPreflight`, default true) + `maxRetries: 5`; a requested preflight that fails only with "Blockhash not found" is
sent again without it and the signature returned. Read allowlists gained `getBlockHeight` + `isBlockhashValid`
(`/sol/api/rpc`, `/islands/api/rpc`, `/market/api/rpc`, `/sol/rpc`; `/sol/rpc` sends default to skipPreflight +
maxRetries 5). Rate limits: the relay routes use the named limiter `sol-send` — 20 NEW transactions / min per IP and
route, re-broadcasts of an accepted signature 60 / min per signature (also on `/sol/rpc`'s send budget), so a 60–90 s
wait never ends in 429. Wallet guard programs (`SendRelay::WALLET_GUARDS` = Phantom's Lighthouse) are accepted NEXT TO
our instructions in every relay guard (never alone, never as the purpose). Tests: `tests/Feature/SolanaSendRelayTest.php`.

## Flow host guarantee

With the Solana host configured or not, and with `SOLANA_HOME_V2` on or off, the Flow host renders byte-identical pages
and headers (`tests/Feature/SolanaSiteTest.php`, plus a cross-tree comparison against the base branch done for F1). Every
markup change sits behind a column-0 `@if(...)` so the off path emits exactly the old bytes.

## Tests

`php artisan test --filter='SolanaSiteTest|SolanaWalletTest|SolanaNavTest'` (host → chain, cache keys, Flow byte-identity, forced v2,
pill markup and placement, noindex meta + header and their flags, Portal on `/` and `/portal`, `SOLANA_HOME_V2`,
Flow-only pages; SIWS nonce/login/replay/expiry/host binding, users migration, Solana nav/footer/banner; deep-link
redirects, canonical, first-visit banner, Islands/FUB entries, Islands layout, Solana copy, Flow-only notes, SIWS
/login, Islands + FUB on the site wallet, robots/sitemap, moved-item redirects, wallet relay boot, env banner) and
`node --test tests/js/sol-wallet.test.mjs` (SIWS checks, Wallet Standard discovery, connect → sign-in → restore →
disconnect, signAndSend, relay send/confirm incl. lost answers, CSRF).

### E2E smoke (`tests/e2e/solana-site-smoke.mjs`, Playwright)

`BASE_SOL=… BASE_FLOW=… node tests/e2e/solana-site-smoke.mjs` drives Chromium over every Solana-host route of the plan
§1 (status, JS errors, key element per page, noindex meta + header, Solana pill, `chain-solana`, no Flow-wallet copy),
robots/sitemap, the first-visit banner (shown, "Got it", stays gone), the Flow host markers (no Solana bundle / banner /
noindex / pill / links unless their flags say so), the cross-chain redirects (address format both ways, moved item) and
a sign-in with the injected QA wallet (picker → SIWS → `/api/v2/auth/me`). With `SMOKE_DEVNET_OK=1` +
`SMOKE_WALLET_KEY=<devnet keypair JSON>` it also unequips and re-equips a worn Flobit through the real item page and the
relay (two devnet fees; the key stays in the Node process, the page only gets a signing callback; refuses unless the
page's cluster is devnet). Flags and defaults: top of the file. Failed resource loads are warnings unless
`SMOKE_STRICT=1`. Exit 1 on any FAIL; `report.json` + screenshots in `SMOKE_SHOTS`.

Local run (8 Dec, both hosts on port 8941, devnet index, `SOLANA_MARKET=true`, builders off): 255 PASS, 2 FAIL, 35 WARN.
Both FAILs are the home hero's `/api/image/nobg/1` 404, because the local QA DB has no Flow Flovatar art; staging shares
`flovatar_testnet`, so it has the art. Warnings: Typekit blocked from this machine and image 404s, same cause. With the
devnet flag: unequip + equip of Flobit #4611686018427387968 on Flovatar #1 (wallet F2XD…), both sent, slot restored.

## Not done yet

Live drip claim (needs the builders program on the site's cluster + the relay allowlist). Solana data (indexer, DAS), the flow_id ↔ mint map
(`App\Chain\CrossChainMap`) and the market: sections below.

## F2 + F4: Solana data pages, read layer, indexer, owner tools (`SOLANA_SITE_DATA`)

Off by default. With `SOLANA_SITE_DATA=true` (and `SOLANA_SITE_HOST` set) the Solana host serves these paths itself
(`routes/solana-site.php`, registered by `App\Chain\Solana\SolSite::routes()` before the Flow routes, Solana host only;
the Flow host keeps every Flow route and page, `tests/Feature/SolanaDataTest.php`):

| Path (Solana host) | What |
|---|---|
| `/showroom`, `/showroom/flobot`, `/showroom/dust-collectible` | the whole collection (Luca Q4 a): Flow tables LEFT JOIN `sol_assets`, plus Solana-only items; badge **On Solana / On Flow** per card; chain filter all / solana / flow with counts; search (# or name), sort, pages. Plain GET links (no JS, cacheable). |
| `/flovatars/{id}[/{addr}]`, `/flobots/{id}[/{addr}]`, `/components/{id}[/{addr}]` | item read live from its PDA `["asset", kind, id]`: art, worn Flobits per slot, traits, owner, explorer link. Not on Solana → "On Flow" card (Flow page + Portal). |
| `/sol/image/flovatar/{id}.svg` | the Flovatar as it looks on Solana: Flow face (`flovatars.svg`) + the Flobits worn **on Solana**, Flow's layer order |
| `/collection/{base58}` | a Solana wallet (DAS + raw reads), hosts with their slots; **"Still on Flow: N → Portal"** for `?flow=0x…` (remembered per browser). A `0x…`/name still reaches the Flow collection routes. |
| `/my-collection` | connect → `/collection/{address}` |
| `/sol/api/showroom`, `/sol/api/item/{kind}/{id}`, `/sol/api/wallet/{addr}` | JSON of the same reads (`?fresh=1` skips the 15 s cache) |
| `POST /sol/api/rpc` | read-only RPC proxy (blockhash, simulate, statuses, accounts) — the keyed URL stays on the server |
| `POST /sol/api/send` | broadcast for sign-only accounts (Privy): `App\Chain\Solana\TxGuard` = signed, ≤ 1,232 B, no ALT, only flovatar program / mpl-core / ComputeBudget |
| `POST /sol/api/webhook` | Helius webhook (raw or enhanced); `Authorization` = `SOLANA_CHAIN_WEBHOOK_SECRET`, else 404 |

**Env** (`config/solana_chain.php`): `SOLANA_SITE_DATA`, `SOLANA_CHAIN_CLUSTER` (devnet), `SOLANA_CHAIN_RPC_URL` **or**
`SOLANA_CHAIN_HELIUS_KEY_FILE` (file holding a Helius URL/key: the key is read at runtime, the cluster's Helius host
is used; never commit either), `SOLANA_CHAIN_FLOVATAR_PROGRAM` (devnet default = the **portal instance** `5x55…`, the
one with the crossed assets and the typed-slot category map; `xKLZ…` on devnet has no category map, so equip there
fails), `SOLANA_CHAIN_COLLECTIONS` (JSON, mainnet), `SOLANA_CHAIN_ART_HOST` (template/Flow art host; devnet crossings
come from Flow testnet → `https://testnet.flovatar.com`; when set, template names from this DB are not shown because
the ids differ), `SOLANA_CHAIN_WEBHOOK_SECRET`, `SOLANA_CHAIN_DAS` (force DAS on/off; default auto = Helius URL).

**Read layer** `app/Chain/Solana/`: `SolanaRpc` (URL resolution, DAS flag), `Addresses` (PDAs: asset, equip, catmap;
collection ↔ kind), `AssetData` (one shape from DAS or raw Core bytes; `eq:<flobit>` = template), `ChainReader`
(collection / wallet / asset reads; DAS confirmed by raw accounts because DAS keeps burned assets), `CategoryMap`
(on-chain map → slot, wear rules), `Reader` (item, wallet, still-on-Flow counts; every live read also upserts the
index), `Showroom`, `Art`, `Indexer`, `TxGuard`, `SolSite`.

**Indexer v1** (tables from `2026_12_07_200001_create_sol_chain_tables`, additive): `sol_assets` (address unique,
`(kind, flow_id)` unique = the flow_id ↔ mint map, owner, holder wallet|equip|listing, equip_host, attrs, burnt),
`sol_equips` (host, slot, Flobit, template), `sol_listings` (F5), `sol_events` (signature, type, asset). Feed:
`php artisan sol:backfill [--kind=] [--listings]` (idempotent; run after deploy and on a schedule) + the webhook
(touched accounts re-read from chain; mints and burns included) + self-healing writes from item reads.
Helius webhook to create (owner step, paid plan): type raw (or enhanced), account addresses = the flovatar program,
the 5 collections and TCMP, URL `https://<solana host>/sol/api/webhook`, authHeader = `SOLANA_CHAIN_WEBHOOK_SECRET`.

**Owner tools (F4)** `resources/js/sol-site/` (bundle `js/sol-site.js` + `css/sol-site.css`): on an item page the
connected owner gets, per slot, **Equip / Change (swap) / Remove**, a visual Flobit picker (only the Flobits whose
template fits that slot and series, from the on-chain map; others greyed with the reason) and a two-step **Gift**.
Transactions: `equip_host` / `unequip_host` (swap = `prev_flobit`, Flow's `setX` semantics) and mpl-core `TransferV1`;
one instruction + compute limit, v0 **without lookup table**, owner pays; simulated through `/sol/api/rpc` first;
program errors shown as sentences. Sizes: equip/unequip 569 B, swap 601 B, gift 316 B.
Wallet: `window.FlovatarWallet` (track W1) `{connect, disconnect, address, signMessage, signAndSend(tx) → signature}`
+ window event `sol-wallet-change` (§Wallet and sign-in: `public/js/sol-wallet.js`, loaded before app.js;
`signAndSend` signs, broadcasts and waits for confirmation). No stand-in: without it the tools say the wallet is not
available. `/sol/api/send` (TxGuard) remains as a relay for sign-only accounts.

Tests: `php artisan test --filter=SolanaDataTest` (routing per host + flag, Flow host unchanged, PDAs + category map,
showroom union/filter/search/sort, live item + index healing + Solana art, collection + still-on-Flow + wallet API,
backfill + webhook with the real swap transaction, TxGuard + send/rpc), `node --test tests/js/sol-site.test.mjs`
(builders byte-for-byte equal to the devnet transactions the page produced). Fixture: real devnet bytes
`tests/Fixtures/sol-site-devnet.json` (public chain data).

## flow_id ↔ mint map (`App\Chain\CrossChainMap`)

For "this item now lives on the other chain" (§Between the hosts) and canonicals. The Solana address of an item is the
PDA `["asset", kind, flow_id]` (deterministic); `sol_assets` says whether it exists now.

| Call | Returns |
|---|---|
| `CrossChainMap::chainOf($kind, $flowId, $live = false)` | `'solana'` (live asset on Solana) · `'flow'` (Flow row, no Solana asset) · `null` (unknown id). `$live` also reads the PDA when the index has no row (1 RPC call, cached 60 s): item pages yes, lists no |
| `CrossChainMap::mintOf($kind, $flowId)` | Solana asset address |
| `CrossChainMap::flowIdOf($address)` | `['kind', 'flow_id']` from the index, or null |
| `CrossChainMap::itemUrl($kind, $flowId, ?$chain)` | absolute item URL on the host where it lives (or of `$chain`) |

Kinds: `flovatar`, `flobit` (Flow `components`), `flobot`, `collectible`, `pack`. Solana item pages also set the
canonical (`CrossChain::setCanonical`) to the host where the item lives now.

## F5: market on the Solana site (`SOLANA_MARKET`)

Merged from `feat/dust-market` (pages, TCMP encoder, chain readers: `docs/SOLANA-MARKET.md`). On the site:
- host default = the first `SOLANA_SITE_HOST` (else `PORTAL_HOST`); RPC default = the site's (`SOLANA_CHAIN_*`).
- **Listings in the read model**: `App\Chain\Solana\Listings` keeps `sol_listings` (+ `data` json: card fields and
  ListState extras, migration `2026_12_07_200002`). `sol:backfill --listings` = full refresh from the chain scan; the
  webhook re-reads the listing of every touched asset on list / edit / buy / delist / transfer; `sol_assets.holder` =
  `listing` when the owner is the ListState PDA `["list_state", asset]`; an item page drops a row whose asset left
  escrow and reads a missing one.
- `SOLANA_MARKET_SOURCE=index`: `/market` reads `sol_listings` (no gPA scan) while the index is fresh
  (`SOLANA_MARKET_INDEX_MAX_AGE`, 900 s, or always with the webhook configured); else the chain scan as before.
- Item pages: listing card (price, "Buy or manage on the market"), "Sell it on the market" link for the owner.
- **Escrow keeps the equips (verified on devnet, 7 Dec 2026)**: Flovatar #16 with 3 worn Flobits listed (TCMP
  `list_core`, `42NV3C69…`), price edited (`4KaGjeNf…`), bought by another wallet (`7u8u9jEJ…`), gifted back from the
  item page (`3vtKwKDX…`). In escrow and after the sale the 3 Flobits stayed owned by the host's equip PDA with the
  same `eq:` attributes; the buyer received them with the Flovatar.
- Market pages in the site's v2 layout (done 7–8 Dec): `sol-market/layout.blade.php` wraps `<x-guest-layout>` (v2 nav,
  chain pill, footer, first-visit banner) with market tabs; the market's own wallet sheet (Privy/injected) is gone. The
  `sol` Alpine store follows `window.FlovatarWallet` (`sol-wallet-change`), `connect()` opens the site picker; sending
  = `signTransaction` + `/market/api/send` (TxGuard: TCMP only), `signAndSend` as fallback (`sendWithSiteWallet` in
  `api.mjs`); Jupiter passthrough wraps the site wallet. Scripts register on the site's Alpine (`alpine:init`) from the
  `head-scripts` stack. Devnet QA with W1's real wallet (QA Wallet, SIWS): list `5EbvL4S8…`, delist `5CDnfYiw…`, buy
  `3uYqTnpk…`, items returned by gift from the item pages `2tFYSWvG…`, `5KZUe15Y…`.

## F7: builders on the Solana site (`SOLANA_BUILDERS`, default off)

Program side = P1's spec v1.2 (flovatar-solana `feat/builders` @ b990109; v1.1 was c93dd21; `docs/BUILDERS.md`, IDL
`scripts/builders/flovatar-builders.idl.json`, copied to `tests/js/fixtures/`). Devnet instance `BuwUzZ…` is **not deployed
yet** (deployer out of SOL); the site was tested against P1's localnet (`scripts/builders/localnet-up.sh`).

- Switches (`config/solana_builders.php`): `SOLANA_BUILDERS` (needs `SOLANA_SITE_DATA`), `SOLANA_BUILDERS_PROGRAM` (devnet
  `BuwUzZezhJSsbQaB1vvcCQiy5GBKW7To7SAnUae1SZkS`; empty = the site's flovatar program, i.e. mainnet after the upgrade),
  `SOLANA_BUILDERS_LIKEE_SERIES` (1), `SOLANA_BUILDERS_GET_DUST_URL` (empty = `/get-dust` with the market on, else Jupiter).
- Routes (routes/solana-site.php, Solana host only, `sol.*` names so they win over W1's Flow-only list; flag off = the
  "This feature lives on Flow" note stays): `/builder`, `/builder/flobot` + `/flobot/builder`, `/builder/dust(/{series})`
  (Likee); `/dust/claim` redirects to W1's ĐUST page `/dust` (balance, drip per Flovatar, Claim button: one drip UI).
- **Flow builders reused**: `App\Http\Controllers\Solana\BuilderController` calls the Flow builder controllers and renders
  their views unchanged inside `sol-builders/page.blade.php` (+ `sol-site` assets + a Solana strip: wallet, ĐUST, Get ĐUST,
  drip). The three Alpine components register through `resources/js/app/chain-data.js`: on the Solana host
  `window.FlovatarChainMixins` (resources/js/sol-builders/pages.js, loaded before app.js) swaps components (= the wallet's
  Solana Flobits), availability (= Flow registry chunk + `["uniq"]` marker) and create (= a Solana tx). Flow host: no mixin,
  identical component (test `test_builders_on_the_flow_host_is_unchanged`).
- Tx builders `resources/js/sol-builders/tx.mjs`: `mint_flovatar_from_spark` (boosts then optional Flobits as remaining
  accounts), `build_flobot` (kits then background), `mint_likee` (`max_price` = the price read from the series account when
  the user signs: never burns more), `set_name` / `add_story` / `set_position` / `unlock`, `claim_drip` (+ idempotent ATA
  create first: v1 needs the owner ĐUST account). CU 400k (Flovatar from a Spark, v1.2) / 300k (Flobot) / 200k. Decoders: `BuilderConfig`, `Config.dust_mint`, registry
  chunk, Likee series; drip preview with Flow's FlovatarInbox rule.
- Customisations: item page owner tools of a Flovatar / Likee (name once, story, position, unlock 3D / chat) with the ĐUST
  price from `["builders"].prices`.
- Relay `/sol/api/send` (`ApiController::relayPrograms()`): flovatar program + mpl-core; + the builders program with
  Token-2022 / Associated Token as **helpers** (allowed next to a builders instruction, never alone) when the flag is on;
  + Tensor TCMP when the market is on (W1's `signAndSend` sends everything through this relay).
- **End-to-end on localnet (7 Dec, ~04Z)**: private copy of P1's chain (`localnet-up.sh` logic, own ledger, port 8999, the
  site served with `SOLANA_CHAIN_RPC_URL=http://127.0.0.1:8999`, `SOLANA_CHAIN_DAS=false`, the localnet collections), W1's
  QA Wallet in the browser, every tx signed in the page and broadcast through `/sol/api/send`:
  Flovatar #6721 from the Flow builder UI (Spark + 2 rare + 2 epic boosts + a hat Flobit equipped at mint, 1,001 B)
  `3BsEGEJh…`; name `3mvb9uVX…`, story `3aHxNqNb…`, position `3gxVLGZP…`, unlock 3D `2K2N9UcX…` (ĐUST 50,000 → 49,690 =
  exactly 100 + 50 + 10 + 150 burned); Flobot #614 (epic parts, 1 epic kit, 735 B); Likee #807 (series 1, max_price =
  5,027.44120933 ĐUST read from the series, burned exactly that) `5FJz473r…`; claim_drip of #6721 with W2's builder
  through the relay `5tnsAiZo…` (+31,034.87 ĐUST); an ATA-only tx is refused by the relay. Not proven on devnet (program
  not deployed there yet). Likee customisations: on the Likee item page `/collectibles/{id}` (8 Dec slice).
- **Spec v1.2 (8 Dec)**: `BuilderConfig.freeze_flow_height` decoded (0 = mints refused, `FreezeNotRecorded` 6090: the UI
  says so before signing), errors 6089–6091, `set_name` checked like the program (3..31 grapheme clusters, no control
  characters, ≤ 64 B Flovatar / 31 B Likee: `nameProblem()`), CU 400k for `mint_flovatar_from_spark`. IDL + P1's localnet
  measurements refreshed in `tests/js/fixtures/`. **Re-run on localnet with P1's v1.2 build** (`test-ledger/p1check`
  .so, sha256 e844613355d7e7c7…, W2's own validator on 8999, stopped after): worst-case Flovatar (2 legendary + 3 epic +
  2 rare boosts = 7 + 4 optional Flobits) `NHBpgkmy…` **275,578 CU, 1,206 B**; Likee `2TASHEWd…` 92,564 CU (a pick with a
  sold-out template failed first with "Sold out." = MaxMinted, as it should); Flobot `FAkgAJgF…` 89,584 CU; Likee name
  "Lumen Fox", story, position and a Flovatar emoji name (`Família 👨‍👩‍👧 Ok`) saved and shown as the item titles;
  claim_drip via the relay `5f5yw3Wz…` 158,075 CU (+53,123.75 ĐUST); ATA-only via the relay → 422.
- Tests: `tests/js/sol-builders.test.mjs` (every instruction vs the IDL: order, writable/signer, fixed addresses, PDAs from
  the IDL seeds, args with an independent borsh encoder; PDAs + tx sizes = P1's localnet run 754/735/729/643/732/1206 B;
  drip = 3,423.77568 ĐUST of the localnet smoke); `SolanaDataTest` builders + relay tests; `SolanaMarketTest` Flow-only.

## Instances: the portal instance + the builders instance on one site (7 Dec)

Devnet has two deployments of the flovatar program: the PORTAL instance `5x55…` (crossed devnet items, the market's
listings) and the BUILDERS instance `BuwUzZezhJSsbQaB1vvcCQiy5GBKW7To7SAnUae1SZkS` (its own config, ĐUST mint
`HKNGi5…`, catmap/raritymap v4, 5 collections, pack sale 1). Mainnet will have one program: there this is a no-op.

- Config: `SOLANA_CHAIN_EXTRA_PROGRAMS` (comma list) + the builders program automatically while `SOLANA_BUILDERS` is on
  and it differs from `SOLANA_CHAIN_FLOVATAR_PROGRAM`. Each extra program brings its 5 collections = its PDAs
  `["collection", kind]` (`App\Chain\Solana\Addresses::instances()`; checked against P1's public.json).
- Every item carries `program` (= the instance of its collection, `AssetData::shape`). Asset / equip / catmap PDAs take
  the program; `Reader::item()` resolves `/flovatars/{id}` among the instances (indexed live row first, else the first
  live PDA, default first); a `sol_equips` row is matched by the Flobit's address (ids can repeat across instances).
- Item pages pass `program` + `collection` to the page script: equip / unequip / gift target the item's program and
  collection; the wardrobe lists only Flobits of the same instance; the customisations (name / story / position /
  unlock) only show on items of the builders program. The Flow builders' components = the builders instance's Flobits.
- An extra instance's item is never a Flow item: no Flow twin on its page, not joined to the Flow row of the same number
  in the showroom (the server's DB is Flow testnet's, whose #6722 is another Flovatar).
- Relay `/sol/api/send`: every indexed program + mpl-core; helpers with the builders: Token-2022, Associated Token and
  the Ed25519 precompile (buy_pack verifies the site's pack reservation in the same tx).
- Market: the extra instances' collections are added to the market's (`Market::collections()`). ĐUST prices of the
  market stay in the market's mint (`SOLANA_MARKET_DUST_MINT`, the portal instance's); the builders' ĐUST is another
  devnet mint (`SOLANA_SITE_DUST_MINT` = `HKNGi5…` makes the ĐUST page show the builders' balance).
- ĐUST page (W1): the drip list = the builders instance's Flovatars only (`SolanaData::dripCollection()`).
- **Templates origin** (`SOLANA_BUILDERS_TEMPLATES_ORIGIN`, e.g. `https://flovatar.com`): the builders program's maps are
  the MAINNET template ids (v4); solana.flovatar.com's DB is Flow testnet's (317 of 321 templates differ; checked with
  the live /builder pages). With the origin set, the Solana builder pages load the origin's template sets
  (`/templates/data/{set}.js`) and Likee series (`window.series` of its `/builder/dust`), and the builders instance's
  item art / template images / Likee layer names come from the origin (`App\Chain\Solana\RemoteTemplates`, cached).
  Local (mainnet DB copy): leave it empty.

Devnet end-to-end (7 Dec, local server on devnet with the builders instance indexed, QA wallet `F2XD…` seeded like
Luca's): Flovatar #6722 from a Spark + legendary/epic/rare boosts + a hat Flobit `2RYqj884…`; Flobot #615 `4ZQnMn6X…`;
Likee #808 `5qSVuvvK…` (a first pick with a sold-out template answered "Sold out."); name "Luca Builder Test" on #6722;
background Flobit equipped on #6722 (builders program); the portal instance's #15: eyeglasses off + on again (portal
program, wardrobe without the builders' Flobits); drip of #6722 from the ĐUST page `7sbYH8YR…` (1,248 days);
pack #31000047 bought from sale 1 with the site's reservation (AMa7…) `2ejZHCUN…`. Screenshots:
`flovatar-kb/notes/assets/solana-builders-devnet-2026-12-07/`.

### Builders = testnet's builder (7 Dec, Luca's review)

- Luca saw wrong trait thumbnails on solana.flovatar.com/builder: the template DATA came from
  `SOLANA_BUILDERS_TEMPLATES_ORIGIN` (flovatar.com, mainnet ids) while the Flow builder JS draws thumbnails from
  `/api/image/template/{id}` of THIS site (testnet ids). Fix: the builder mixins wrap `getTemplateUrl` / `getTempUrl`
  with `SOL_SITE.builders.templatesOrigin`, the same value the server used for the template script / Likee series
  (`templateArt()`, resources/js/sol-builders/links.mjs) — data and art can't come from two sites. The option stays,
  default empty: with P1's testnet-native builders instance the Solana host uses its own (= testnet's) templates.
- The page is testnet's builder: same Flow views / JS / data; no Solana strip any more (wallet in the header, ĐUST and
  the drip on /dust, errors in the builder's own modal); the Solana builder routes answer to the Flow route names for
  the request (`BuilderController::asFlowRoute`) so the layout renders the same (header-transparent, no footer on
  /builder, Builder active in the nav). Checked against testnet's stealth v2 at 1536×1100 and 390 px, all three
  builders: identical builder DOM (structure signature), same body classes; differences left = the Flow host's Portal
  banner (testnet only) and the wallet bits of the header (Connect Solana wallet / chain pill / W1's first-visit toast).

## Flobit Upgrader (`SOLANA_UPGRADER`, default off)

Program side: flovatar-solana `programs/upgrader`, `docs/UPGRADER-SOLANA.md` (devnet rehearsal instance
`UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT`, reads the rehearsal flovatar instance `DcB6…`).

- Config `config/solana_upgrader.php`: `SOLANA_UPGRADER=true`, `SOLANA_UPGRADER_PROGRAM` (default the devnet rehearsal id),
  `SOLANA_UPGRADER_FLOVATAR_PROGRAM` (empty = `SOLANA_CHAIN_FLOVATAR_PROGRAM`). Page config `window.SOL_SITE.upgrader`
  (`{program, flovatarProgram}`, null when off); the send relay (`ApiController::relayPrograms`) accepts the program.
- Page: the collection page's Flobit tab (the Flow upgrade bar + modal). `resources/js/sol-upgrader/tx.mjs` (pure:
  PDAs, decoders, the draw, instructions, error texts) + the `solUpg*` methods of the collection mixin
  (`resources/js/sol-collection/index.js`). Selection: Flow's rule (same rarity, not Spark/boost/kit) + same series,
  common/rare/epic, Flobits of the upgrader's flovatar instance only.
- Two wallet transactions, like the Flow Upgrader v2: **1. Burn** (commit: 10 Flobits + Đ20 burned, ORAO VRF
  randomness requested) → "Revealing…" (the oracle answers in ~2 s on devnet) → **2. Reveal my Flobit** (reveal; the
  pool reveals in commit order, so the page first reveals earlier waiting upgrades of that pool, then ours) → the
  Flobit card. Closing the tab is safe: on the next visit the upgrade bar says "You have an upgrade waiting to be
  revealed" + Reveal (pending requests = every pool's tickets head..next owned by the wallet). Plain v0, no ALT: commit
  1,112 B / 400k CU limit (≈ 178k used), reveal 551 B / 400k (≈ 40k used).
- Tests: `tests/js/sol-upgrader.test.mjs` (program vectors from flovatar-solana `docs/upgrader-vectors.json`, live
  devnet account bytes, plan rules, tx shape, pending lookup), `SolanaCollectionTest::test_flobit_upgrader_flag`.
  Live devnet check with the page's own builders: `bin/sol-upgrader-e2e.mjs` (test wallet keypair by path).

### Flobit Upgrader page (`/upgrader` on the Solana host)

Luca 26 Dec 2026: "the upgrader also on Solana with the same functionality and UI like the production one". The Flow
page (`resources/views/upgrader.blade.php`, Alpine `upgraderPage` of `resources/js/app/upgrader.js` + the rules in
`upgrader-logic.mjs`) on the Solana program:

- Route `sol.upgrader` (routes/solana-site.php, on while `SOLANA_UPGRADER` + the data pages are on) wins over the
  Flow-only list; `Chain::servedOnSolana()` lists `upgrader` then, so the Flow-only note and the sitemap filter skip it.
  Flag off = the Flow-only note as before. Flow host: untouched (the Flow route, view and data).
- Data: `App\Chain\Solana\UpgraderPool` = the Flow `UpgraderPool` snapshot shape, from ONE getMultipleAccounts of the
  config + pools `["upool", series, output rarity]` (series 1 and 2) through the server RPC; available = len − reserved;
  per-slot counts from the entries' category byte; designs = each pool Flobit's Core `template_id` (cached forever per
  id) named by `TemplateMeta` (the instance's art source); input templates (series + rarity) from the flovatar
  catmap + raritymap. Cached 60 s (+5 min stale), `?minHeight=<slot>` after a commit/reveal, last good copy on RPC
  errors, nothing read = all 0 and upgrades off. API `GET /sol/api/upgrader/pool` (no-store).
- Proof: `php artisan sol:upgrader-pool --verify [--fresh]` compares the served snapshot with a fresh uncached read
  (pools, every pool asset: owner = pool authority, template in the pool's series/rarity/slot). Exit 1 on any diff.
- View `resources/views/sol-site/upgrader.blade.php`: the Flow markup (same classes and `data-upgrader` hooks; a node
  test keeps the two in step) with the Solana copy: site wallet connect, "small Solana network fee", the reveal sends
  the Flobit to the wallet (no Inbox, no refund state), no marketplace sweep.
- JS: `resources/js/sol-upgrader/page.js` = the chain mixin of `upgraderPage` (installed from js/sol-site.js before
  app.js, `chainData`): wallet Flobits from `/sol/api/collection/{addr}` mapped by `page-logic.mjs` (program maps
  decide rarity/series/slot), ĐUST of the config's mint via the RPC proxy, pending = `findPendingUpgrades`, commit →
  wait for ORAO → reveal (earlier tickets of the pool first; a refused reveal leaves "Reveal my Flobit"). Thumbnails:
  art host image; layers cropped from the same-origin copy `GET /sol/image/template/{id}.svg` (art source has no CORS).
- Links: More menu (2nd, after Story), footer, the collection Flobit tab's rule line + "See what's in the Upgrader".
- Tests: `SolanaUpgraderPageTest` (fixture `tests/Fixtures/sol-upgrader-devnet.json`), `SolanaNavTest` (More order),
  `tests/js/sol-upgrader-page.test.mjs`.
