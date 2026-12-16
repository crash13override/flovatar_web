# The Portal (one-way Flow → Solana migration page)

The page real holders use to move Flovatars and Flobits from Flow to Solana. It lives in this repo (Blade + Alpine + the
site's FCL) and talks to the **portal service** (another repo: `flovatar-solana/claim-service`, portal mode) through
`/portal-api/`, which nginx proxies to the service on the same host. Service spec: `flovatar-solana/docs/PORTAL-SPEC.md`
(v1.1). Test deployment: https://solana.flovatar.com (Flow testnet → Solana devnet).

## Switches (`config/portal.php`)

| `.env` | Meaning |
|---|---|
| `PORTAL_ENABLED=true` | registers `GET /portal` on every host of the site. Unset = no route, no markup, no script (the site is unchanged) |
| `PORTAL_HOST=solana.flovatar.com` | on this host `/` IS the portal (route `portal.home`, registered before `home`); every other path of the host is the normal site |
| `PORTAL_API_BASE=/portal-api` | same-origin path of the service API (nginx `location /portal-api/ { proxy_pass http://127.0.0.1:8920/; }`) |
| `PORTAL_IMAGE_BASE=` | origin of the item images (`/api/image/...`); empty = this site (only useful for local work) |
| `PORTAL_PRIVY_APP_ID=` | Privy **App ID** (public: it goes to the browser) = the Solana account (email sign-up) is offered as the default destination. Empty = Solana wallets only. Never put the Privy app **secret** in this `.env`: nothing here uses it |
| `PORTAL_PRIVY_CLIENT_ID=` | optional Privy app client id (public) |
| `PORTAL_PRIVY_LOGIN_METHODS=email` | sign-in methods handed to Privy (`loginMethods`): `email` (default), `google`, `apple`, `discord`, `twitter` (`App\Support\PortalPrivy::loginMethods`; each must also be on in the Privy dashboard). The pages render the email form only for now; OAuth is wired in the provider (`loginWithOAuth` / `completeOAuth`) but has no buttons |
| `PORTAL_PRIVY_FUNDING=true` | "Add SOL with card or Apple Pay" (Privy funding) for a Solana account (Privy) short of SOL. Mainnet only: never shown on a test cluster. Needs funding methods switched on in the Privy dashboard |

After changing them: `php artisan config:cache && php artisan route:cache`, reload FPM. Testnet behaviour is kept: the
`APP_BANNER` bar shows, and the page carries `noindex` whenever the Flow network is not mainnet.

## Rehearsal (`PORTAL_MODE=rehearsal`, devnet rehearsal of the mainnet launch)

`PORTAL_MODE=rehearsal` + `PORTAL_FLOW_NETWORK=mainnet` (both, Portal enabled; `App\Support\PortalMode`) turn the page
into the rehearsal: holders prove ownership on **Flow mainnet** with a wallet signature (FCL account-proof: no
transaction, nothing leaves the wallet, nothing is locked) and receive **devnet copies** (same ids, art, traits). Any
other combination = the normal Portal. Only solana.flovatar.com sets them; the Flow hosts never see any of it.

- **FCL on this page only**: `window.PORTAL.fcl` (config `portal.fcl.mainnet`) re-points FCL at mainnet in
  `startRehearsal()` (access node, discovery, `0xName` aliases of the site's Cadence readers, so the Flovatar/Flobit
  lists read mainnet). Discovery lists Flow Wallet + Dapper only (`include` + `exclude` Blocto, NuFi, Ledger). FCL's
  session is stored under `flovatar.portal.rehearsal:` keys, never the site's (testnet) session. Images and "Original
  on Flow" links come from https://flovatar.com (`PORTAL_FLOW_SITE`, `PORTAL_IMAGE_BASE` still wins).
- **Proof**: the account-proof resolver returns `{appIdentifier: window.location.origin, nonce}` with a nonce of the
  service (`GET /proof/nonce`, prefetched at page load and after every sign-in: Dapper opens its popup from the click,
  the resolver must answer at once). A fresh proof in the FCL user goes to `POST /proof` → token `{proof, flowAddress,
  expiresAt, allowed}` (30 min, kept in localStorage). No service nonce = the wallet is not opened at all.
- **Steps**: 2 = connect + sign (+ "Sign to prove they're yours" for a stored session), pick (ĐUST = `holdings.dustEpoch`
  amount, once per account); 3 = Pay (unchanged) then **B "Prove they're yours"** = `POST /claim {job, proof}`
  (idempotent, re-sent on poll until the job shows it); an expired token asks for a new signature first. `/quote`
  carries `proof`; `proof_*` refusals reset the token. No Flow transaction link anywhere.
- **Copy**: banner "Rehearsal" (English only, no Italian: Luca 16 Dec), Dapper notice (signature works here; the real lock tx needs Dapper's
  approval), ex-Blocto notice (move to Flow Wallet first). The Solana host's bottom bar says "REHEARSAL - Solana devnet
  copies of Flow mainnet items" (`SolanaLogin::banner`, `SOLANA_SITE_BANNER` still wins). The Solana collection page
  drops "Still on Flow" (it counted Flow testnet DB rows).
- **Demo**: `?mock=1` runs the rehearsal service in the browser (`createMockApi({rehearsal: true})`); the demo Flow
  wallet signs at once and holds made-up items (no chain reads).
- Service API: KB `notes/rehearsal/STATE.md` § "A → B interface"; helpers + tests: `resources/js/portal/rehearsal.mjs`,
  `tests/js/portal-rehearsal.test.mjs`, `tests/Feature/PortalTest.php` (rehearsal tests).
- Flow staging host during the rehearsal (plan D-R11): `SOLANA_POINTERS=false`, `PORTAL_PAGE_MODE=off` and
  `PORTAL_PAGE_REDIRECT=https://solana.flovatar.com/portal` (GET /portal → 302; `config/portal_page.php`).

## Files

| File | What |
|---|---|
| `app/Http/Controllers/PortalController.php` | renders the static page (no data, no session, edge-cacheable) |
| `resources/views/portal.blade.php` | the page: its own document (not the site layout; on the Solana host the site's navigation and footer are included round it, see "Site navigation"), 4 steps + the portal scene (the WebGL canvas, and the flat ring it falls back to: a swirl drawn by a small PHP loop) |
| `resources/js/portal/index.js` | Alpine component `portal`: state machine of the 4 steps, API client, resume after reload |
| `resources/js/portal/core.mjs` | pure helpers (base58 / Solana address check, amounts, plan, job normalising, messages); unit-tested |
| `resources/js/portal/solana.js` | the ONE thing the Solana wallet signs: the SOL deposit (`@solana/web3.js`) |
| `resources/js/portal/mock.mjs` | demo service (`?mock=1`), same answers as the real API, + the demo Face ID provider (`createMockPrivy`) |
| `resources/portal-privy/` | the Face ID account: Privy's headless hooks in a hidden React root behind a small provider object (`src/index.jsx`). **Its own npm package** (Privy + React 19 + Vite, same versions as the wallet lab tested on real devices), so React/Privy never enter the site's dependencies |
| `bin/portal-privy.mjs` | `npm run portal:privy`: installs that package when its lockfile changed and builds it to `public/js/portal-privy/` (`index.js`, `c/*`, `manifest.json`); skips when nothing changed |
| `resources/js/portal/porthole.js` | the portal scene in WebGL (decorative): black core with its rim light, wavy cyan + magenta rings, lightning, sparks, the light it throws around. Raw WebGL, no library, **its own chunk** (`js/portal-gl.js`), see "The portal scene" below |
| `resources/js/portal/scene.js` | the fallback's sparks canvas (2D; off under `prefers-reduced-motion`) |
| `resources/scss/portal.scss` | the page's own stylesheet (brand tokens = Site v2 tokens; only fonts the site already ships) |
| `resources/scss/portal-site.scss` | Solana host only: the styles of the site's navigation and footer round the page (`css/portal-site.css`) |
| `resources/js/portal/site-wallet.mjs` | Solana host only: how the page's account and the navigation's wallet follow each other (pure rules) |
| `tests/js/portal.test.mjs`, `tests/js/portal-site.test.mjs`, `tests/Feature/PortalTest.php`, `tests/Feature/SolanaSiteTest.php` | unit + route/markup tests |

Bundles: `js/portal.js` and `css/portal.css` (Mix) and the scene chunk `js/portal-gl.js` (a dynamic `import()` in
`portal.js`, about 10 KB gzipped, fetched right after the page starts), plus the Face ID account script `js/portal-privy/index.js` (+ ~50
lazy files, about 0.7 MB gzipped in total) which is **not** part of `npm run production` and is **never loaded with the
page**: `portal.js` imports it (`import()` of the URL in `window.PORTAL.privy.chunk`) the first time the holder points at
the Face ID button, or at load when a Face ID session was used here before. A site that serves the Portal with
`PORTAL_PRIVY_APP_ID` runs `npm run portal:privy` in its deploy script after `npm run production` (first run: `npm ci` of
the sub-package, ~1 min and ~700 MB in `resources/portal-privy/node_modules`; later runs are instant unless it changed).
Without the built script (no `manifest.json`) or without the App ID, `window.PORTAL.privy` is `null` and the page offers
the wallets only. `portal.js` is loaded **before** `app.js`: it registers the Alpine
component on `alpine:init` and uses what `app.js` brings (Alpine, `window.fcl` configured for the site's Flow network with
Flow Wallet + Dapper discovery, `window.getCollectionsFlovatar` / `getCollectionsComponent` with their big-wallet fallback).
The page never calls `initApp()`, so the site's own user handling stays out of the way.

## The four steps

1. **Choose your destination.** Two ways to get a Solana destination:
   - **Default: "Create your Solana account with email"** (a Privy embedded wallet). First screen = email + "Send
     code"; the 6-digit code is typed in OUR page → `ensureWallet()` → signed in, shown as "Your Solana account". No
     other step. Face ID / passkey is OPTIONAL (shared helpers `resources/js/sol-account/account.mjs`, same on Portal,
     Islands and FUB): "Already registered? Sign in with Face ID / passkey" only where
     `PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()` is true; after an EMAIL sign-in on such a
     device, for a user without a passkey, a skippable "Add Face ID for faster sign-in next time" card (Skip remembered
     in localStorage `flovatar.sol-account.passkey-offer.skipped`; a failed / cancelled prompt keeps the holder signed
     in). Never offered to wallet users. Errors = a friendly sentence + "(Details: step · code · name: message)", and
     `console.error('[privy] <step> failed', error, sdkState)`. The session is Privy's own, so a reload stays signed in;
     "Sign out" ends it. Nothing opens in a popup. The account pays the Solana cost and receives the items.
   - **"I already have a Solana wallet"** (folded; opens by itself when a wallet was used here before or the page runs
     inside a wallet app): Phantom / Solflare / Backpack (`window.phantom.solana`, `window.solflare`,
     `window.backpack`). Connecting only shares the address. The wallet pays and is the default destination; "Send them
     to a different Solana address" takes any valid address (base58, exactly 32 bytes). On a phone without an injected
     wallet the buttons become "Open in Phantom / Solflare" deep links (in-app browser).
2. **Step into the portal.** `fcl.authenticate()`; the wallet is read from chain with the site's readers; up to
   `config.flow.maxItems` (20) Flovatars / loose Flobits; Flobits worn by a Flovatar are shown on its card and travel with it.
   Dapper Wallet accounts are told to switch (they cannot send this transaction).
3. **Cross**: summary, the one-way warning + a checkbox, then two buttons in sequence:
   - **A "Pay X SOL"**: `POST /quote {flowAddress, solanaAddress, flovatarIds, flobitIds}` (asked when the step opens) →
     `getBalance` through `POST /rpc` → `getLatestBlockhash` → a **v0 transaction without lookup table**:
     `SystemProgram.transfer(payer → relayer, lamports)` with the job's `reference` appended to the instruction keys as
     read-only non-signer → `POST /fund {job, signature}` (the service confirms the deposit; retried while it settles).
     A wallet signs and sends it itself (`signAndSendTransaction`). A **Face ID account only signs** (Privy
     `signTransaction`, no prompt: pressing "Pay" is the confirmation) and the page hands the signed bytes to
     `POST /send`, which broadcasts nothing but SOL transfers to the relayer.
   - **Not enough SOL.** The payer needs the quote + 0.0009 SOL (its fee and the minimum a Solana account must keep,
     `SOL_TX_MARGIN`). A wallet gets the note "Not enough SOL: you need X" (+ faucet / buy hint). A Face ID account is new
     and empty, so it gets the **"First, add SOL to your account"** step: on devnet **"Get test SOL (free)"** =
     `POST /faucet {address, job}` (the service sends exactly what is missing: 0.1 SOL at most, once per address per
     24 h); on mainnet **"Add SOL with card or Apple Pay"** (Privy `useFundWallet`, behind `PORTAL_PRIVY_FUNDING`);
     always the account address with a Copy button, for an exchange withdrawal or another wallet.
   - **B "Send through the portal"**: `fcl.mutate` with the exact `config.flow.txCode` and
     `[flovatarIds:[UInt64], flobitIds:[UInt64], solanaAddress:String, jobId:String]`, proposer = payer = authorizer = the
     user → wait for the seal → `POST /lock {txId}`.
   After the payment the travellers and addresses are locked (the quote is for exactly them).
4. **Arrival.** Polls `GET /job/:job`: per item status, Solana Explorer links, what the trip cost and what was refunded.
   Items that landed in the signed-in Face ID account: "Where are my Flovatars?" (View on Solana now, flovatar.com with
   the same email + Face ID soon, "Export my account" = Privy's own export screen, to move it into Phantom). Items sent
   to a wallet: how to see them in Phantom (devnet). `awaiting_payment` (items locked on Flow, deposit missing) shows
   **Pay to complete**; `expired`, `needs_review` and `failed` have their own notes.

**Your crossings** = `GET /history?flow=…` + `?solana=…` merged; a row opens its job (`?job=<id>` in the URL, also accepts a
Flow transaction id), `awaiting_payment` rows offer "Pay to complete".

Resume: the current job (id, deposit signature, paid flag, travellers, Flow tx id) is kept in `localStorage`
(`flovatar.portal.v2`), so a reload continues where it was: payment being confirmed, paid-but-not-sent (travellers come
back selected once the same Flow wallet is connected), sealing, arrival.

If the service is down the page says so, keeps steps 1–2 usable, retries by itself and links to the demo.

## The portal scene

One square `<canvas class="pt-gate__gl">` centred on the gate, 2.5 gate diameters wide so the halo, the lightning and the
light it throws have room (`span` in `index.js` = the factor in `portal.scss`). `portal.js` imports `porthole.js` when the
page starts; the gate carries `is-gl-wait` from the markup (nothing drawn yet), then `is-gl` (porthole on) or neither
(the flat ring of the stylesheet + the 2D sparks). The flat ring comes back when the browser has no WebGL, when the
context is lost (and the porthole returns when it is restored), and with `?gl=0`.

What is drawn (three draw calls a frame: sparks, one full-canvas quad, lightning): a black core with a lilac rim light on
its upper left; six wavy rings, cyan and magenta in turn, the inner one closed and the others two tapered arcs each, the
inner ones turning faster; the border's light (a soft magenta halo, a hot band, wisps that follow the suction, thin cyan
filaments, long rays); pink-white lightning out of the ring field; sparks on spiral paths; a faint grid and stars bent
towards the hole, visible only where its light falls. Palette: magenta `#C92BD6`, cyan `#3FF2E4`, rim `#F39BFF`, lightning
`#FBD9FF`, core black. Red never appears.

The page state sets the parameters (`PHASES` in `porthole.js`, eased from one to the next):

| Page state (`phase`) | Porthole |
|---|---|
| `idle` (waiting for a destination) | calm: half open (0.55), slow, no lightning, a few sparks |
| `locked` (destination chosen) | opening (0.8), first lightning, light suction |
| `ready` (travellers picked) | open (1), suction, lightning |
| `crossing` (the Flow transaction is out) | dilated (1.2), fast, full suction and lightning; each traveller reaching the core gives a pulse and a short shake of the gate |
| `arriving` (items being created on Solana) | spits (suction −1, turning the other way); each arrival is a puff of sparks out of the core |
| `arrived` | calm again |

On a phone, from step 2 on, the gate is the small ring of the pinned bar: three rings, less lightning and light
(`mini`, when the gate is under 120 px).

Rules it keeps: lightning changes on one 7.5 Hz clock (never 8 changes a second) and nothing strobes; under
`prefers-reduced-motion` it is one still picture per state (no lightning, sparks, pulse or shake); it stops drawing while
the tab is hidden or the gate is off screen; the canvas resolution is capped (1.5 device pixels per CSS pixel, 2 for the
small phone canvases), and when frames are slow it tries a lighter picture and keeps it only if that made them faster.
No `console` calls in this chunk (the site's Node polyfills would be bundled with it).

The chain pill of the site's navigation shows this porthole as a 28 px icon. That one is a CSS redraw, not this scene
(no canvas, no WebGL context on every page): `resources/scss/v2/_chain-porthole.scss`, docs/SOLANA-SITE.md § Chain pill.
When the look here changes (palette, ring count of `mini`), change it there too.

QA: `Alpine.$data(document.querySelector('.pt')).scene.qa` has `freeze(sec)` (hold a frame), `set({open, suck, …})`,
`level(n)`, `bench(n)` (ms per frame, GPU included), `info()`, `lose(ms)` (lose the context, restore it after `ms`).

## Site navigation (Solana host)

On the Solana host with the v2 site (`Chain::isSolana() && SiteV2::active()`, `$siteChrome` in the view) the Portal sits
under the **site's navigation** (logo, menu, Solana wallet button, chain pill, burger on phones) and above the **site's
footer**, like every other page there. On any other host (and with `SOLANA_SITE_V2=false`) the page is unchanged: its own
small header (logo, route chip, "Your crossings") and its one-line footer.

What changes on the page itself: its header is dropped (a second logo under the site's would be noise), "Your crossings"
moves beside the kicker (`.pt-hero__top`), and the page's footer line loses its `flovatar.com` link (the site's footer
has the links). Nothing else moves; the steps, the scene and the phone bar are the same markup.

How it is built:

- **Still its own document.** The page does not use the site layout: no `app.css`, no `v2.css`, no `initApp()`. Their
  page-wide rules (reset, type, forms, `.btn`) would restyle the page's own markup. The view includes the same partials
  the layout does, `partials/v2/navigation` and `partials/v2/footer`, each inside a `.pt-site` wrapper with an Alpine
  scope of its own (`x-data`), outside the page's `.pt` component.
- **`css/portal-site.css`** (`resources/scss/portal-site.scss`, 54.7 KB, 10.3 KB gzipped; only loaded with `$siteChrome`)
  compiles the **same SCSS partials** the site compiles (`layouts/buttons`, `layouts/header`, `v2/buttons`, `v2/nav`,
  `v2/chain`, `v2/wallet`, `v2/footer`, the v2 tokens), so the navigation cannot drift from the site's. The few page-wide
  rules of `app.css` they lean on (box-sizing, links, lists, buttons, the email field, `.container`) are repeated inside
  `:where(.pt-site)`, so they weigh what they weigh on the site and reach nothing outside the wrappers. For this the
  `.btn` rules moved out of `layouts/_common.scss` into `layouts/_buttons.scss` (`app.css` is byte-identical).
  `tests/js/portal-site.test.mjs` compiles the sheet and fails when a selector could match the page's own markup, or when
  the page starts using one of the site's class names.
- **Body classes**: `pt-body pt-body--site site-v2 chain-solana` (the partials are scoped to `.site-v2`; on `body` it
  only sets custom properties).
- **Layers.** `#main-nav` gets `z-index: 60` on this page (20 on the site): on phones the Portal's stage is a bar pinned
  to the top (`z-index: 20`) from step 2 on, and the burger panel, the chain menu and the drop-downs must open above it.
  The navigation is not sticky: it scrolls away and the pinned bar takes the top, as before. The wallet picker is a
  full-window dialog (`z-index: 1000`), above both. The site's footer is a plain block here (in the layout it is a
  `table-footer-group`).
- **No first-visit banner** (`partials/v2/chain-welcome`) on this page: it floats over the bottom of the window, where
  this page has its buttons, and half of it is a link to this page. Other pages of the host keep it.
- **Chain pill**: "Visit the Portal" carries `aria-current="page"` (yellow). The Portal has no twin on Flow, so "Go to
  the Flow side" goes to the Flow site's home (`Chain::otherHomeUrl()`, like on every page).
- **Scrolling.** With a footer after the page, two things that the end of the document used to do for free are done by
  the component: `focusStep()` never scrolls past the end of the page's own content, and `holdPageEnd()` keeps the
  window at that end when a step closes and the content gets shorter (otherwise the footer slides in and pushes the
  sticky portal out of view in the middle of a crossing). Both stop above the test deployments' `#env-banner`.
- **Scripts**: `js/portal.js`, then `window.SOL_WALLET` + `js/sol-wallet.js` (the navigation's wallet, 125.6 KB, 35.6 KB
  gzipped, the file every page of the Solana site already loads), then `js/app.js`. `SOL_WALLET.fclGuard` is `false`
  here: on the rest of the Solana site `fcl.authenticate()` is replaced by the Solana picker, but this page's step 2
  connects a real Flow wallet.

### Two wallets, one account

The navigation's wallet button (`window.FlovatarWallet`) is the visitor's sign-in to the **site**. Step 1 of the page is
the **destination** of the crossing: its own email form, its own wallet list, the deposit it signs, the saved state that
resumes a crossing. Step 1 was not rebuilt on top of `FlovatarWallet`: the page pays the deposit through its own, tested path
(`solana.js`: the wallet itself signs and sends; `FlovatarWallet.signAndSend` goes through the site's relay instead), it
has the passkey offer, the funding step and the resume by saved wallet, and it must keep working on hosts without the
site round it and in demo mode. Swapping the money path for a menu was not a safe trade. So both stay, and they follow each other so that they never disagree in
front of the holder. The rules are pure functions in `resources/js/portal/site-wallet.mjs` (unit-tested);
`index.js` only carries them out, after `FlovatarWallet.ready` (the navigation has picked up the wallet of an earlier
visit):

1. The navigation is connected and the page has no destination: the page takes the same account. Step 1 shows it; the
   holder still presses Continue.
2. The page gets a destination and the navigation shows nobody (or the same address): the navigation connects the same
   account with `connect(id, {signIn: false, silent: true})`: no prompt, no signature. Its menu says "Wallet connected,
   not verified"; the holder can verify from there.
3. A chosen destination is never changed from outside, and nothing moves while a crossing is under way.
4. Leaving the account in one place (Disconnect / Sign out) lets go of it in the other, when it is the same account.
   The page's Disconnect really disconnects the wallet from this origin, and the email account is one login, so the
   navigation could not go on using either. A different account in the navigation is left alone.
5. Two different accounts (possible only from earlier visits): both stay, and step 1 says so: "The menu at the top
   shows another account (52vw…uq2Z): the one connected to the site. This crossing uses the account above."

The email account is **one provider for both**: `sharedAccountProvider()` (`resources/js/sol-account/account.mjs`) keeps
one Privy provider per page (app, cluster, sign-in methods), created by whoever asks first. Two would be two hidden React
roots and two wallet iframes running one login side by side.

Demo mode (`?mock=1`) is left alone: the page's demo accounts are fakes of its own and the navigation keeps showing
"Connect".

QA (fake wallets with throwaway keys and a fake account provider, real sign-in check on the server): navigation first →
page adopts; page first → navigation follows, no signature asked; Disconnect on either side → both let go, server session
anonymous; reload with both saved → one account, step 2; different accounts → the note, and the page's Disconnect leaves
the navigation alone; the same five with the email account, with exactly one provider created. Computed styles of every
element of the navigation and the footer were compared with a normal site page (`/privacy`) at 1440 and 390 px: 232
elements, the differences are the ones listed above (z-index, footer display, the current-page item) plus animation
phase.

## Demo mode (`?mock=1`)

Runs the whole flow in the browser against `mock.mjs`: nothing is signed, paid or sent, and the Privy script is never
loaded. The email form drives a fake provider: any email, any 6-digit code (`000000` = wrong code, an email with
"fail" = the code cannot be sent), a pretend passkey (`?passkey=1` / `?passkey=0` force the platform-authenticator check,
`?nopasskey` = the Face ID prompt is cancelled), a fixed demo address that starts with 0 SOL (so the "Add SOL" step
and the fake faucet show). Under "I already have a Solana wallet": "Use a demo Solana wallet" (funded); step 2: "Use a
demo Flow wallet" (reads the testnet test account from chain, canned items if that fails). Options for QA:
`&speed=4` (faster), `&broke=1` (demo wallet without SOL), `&unpaid=1` (crossing ends in `awaiting_payment` → Pay to
complete), `&fail=1` (an item fails → `needs_review`), `&nofaucet=1` (the test faucet is empty), `&gl=0` (the flat ring instead of
the WebGL porthole; works without `mock` too). Demo jobs live in `localStorage` (`flovatar.portal.mock.jobs.v2`).

## QA without real wallets

- The page honours the site's external-signer switch (`window.extSession.active` + `window.extMutate`, as
  `resources/js/flow/fcl-tx.js`), so the wallet QA bridge can capture/sign the Flow transaction.
- A fake `window.phantom.solana` (`connect`, `signAndSendTransaction`) + a stubbed `/portal-api/*` exercise the real code
  path; the deposit can be decoded with `@solana/web3.js` (`VersionedTransaction.deserialize`).
- `.pt-face[data-face-sdk]` = `loading | ready | failed`: the state of the real Privy script (empty until it is asked for).
- The real sign-up needs a real inbox (Privy emails the code; a Privy dashboard test account helps): test it by hand.
  Mock e2e of all three pages: `~/flovatar-kb/testnet/portal-web/account-email-e2e.mjs`. Privy only
  accepts the origins listed in its dashboard (the page then stays "ready" but the embedded iframe is blocked).

## Tests

```
node --test tests/js/portal.test.mjs tests/js/portal-site.test.mjs
php artisan test --filter='PortalTest|SolanaSiteTest'
```
