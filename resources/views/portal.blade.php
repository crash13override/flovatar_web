{{--
    The Portal: one-way Flow -> Solana migration (config/portal.php, docs/PORTAL.md, resources/js/portal).
    A document of its own (not the site layout: no app.css, no initApp): four numbered steps on the left, the portal on
    the right. Everything dynamic is the Alpine component `portal` (js/portal.js, loaded before app.js which brings
    Alpine + FCL). On the Solana host the site's v2 navigation and footer go round it ($siteChrome, docs/PORTAL.md
    § Site navigation); everywhere else the page keeps its own small header.
--}}
@php
    // The site's navigation + footer round the page: only where the site is the Solana v2 site (css/portal-site.css
    // carries their styles, js/sol-wallet.js the navigation's wallet button).
    $siteChrome = \App\Support\Chain::isSolana() && \App\Support\SiteV2::active();
    // The swirl inside the ring: logarithmic spiral arms as flat-colour bands (drawn once here, spun by CSS).
    $arm = function (float $phase, float $width, float $twist = 2.6, float $r0 = 3, float $r1 = 100, int $n = 120): string {
        $edge = function (float $offset) use ($phase, $twist, $r0, $r1, $n): array {
            $pts = [];
            for ($i = 0; $i <= $n; $i++) {
                $r = $r0 * pow($r1 / $r0, $i / $n);
                $a = $phase + $offset + $twist * log($r / $r1);
                $pts[] = round($r * cos($a), 2).' '.round($r * sin($a), 2);
            }
            return $pts;
        };
        return 'M'.implode('L', $edge(0)).'L'.implode('L', array_reverse($edge($width))).'Z';
    };
    $arms = [];
    $colors = ['#EF2AC1', '#6657D3', '#91E3F9', '#411793', '#FCEB4F', '#6657D3'];
    foreach ($colors as $i => $c) {
        $arms[] = ['d' => $arm($i * (2 * M_PI / count($colors)), (2 * M_PI / count($colors)) * ($c === '#FCEB4F' ? 0.34 : ($c === '#91E3F9' ? 0.5 : 0.72))), 'fill' => $c];
    }
    $testnet = config('services.flow.network') !== 'mainnet';
    // devnet rehearsal (App\Support\PortalMode): proof of ownership on Flow mainnet, copies on Solana devnet
    $rehearsal = $rehearsal ?? false;
    // Face ID glyph (the corner brackets + face)
    $faceIcon = '<svg class="pt-faceicon" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16v-5a5 5 0 0 1 5-5h5M32 6h5a5 5 0 0 1 5 5v5M42 32v5a5 5 0 0 1-5 5h-5M16 42h-5a5 5 0 0 1-5-5v-5"/><path d="M17 19v4M31 19v4M24.5 19v8.5h-2.5M17 31.5c2 2.3 4.4 3.4 7 3.4s5-1.1 7-3.4"/></svg>';
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
@if($rehearsal)
    <title>The Portal rehearsal · Flovatar: Flow to Solana devnet</title>
    <meta name="description" content="Rehearse the crossing: prove your Flovatars are yours with your Flow wallet and receive a copy on Solana devnet. Nothing leaves your Flow wallet.">
@else
    <title>The Portal · Flovatar: Flow to Solana</title>
    <meta name="description" content="Step through the portal: move your Flovatars and Flobits from Flow to Solana. One way, four simple steps.">
@endif
@if($testnet || $rehearsal)
    <meta name="robots" content="noindex, nofollow">
@endif
    <meta name="theme-color" content="#180830">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
    <meta property="og:type" content="website">
    <meta property="og:title" content="The Portal · Flovatar: Flow to Solana">
    <meta property="og:description" content="Step through the portal: move your Flovatars and Flobits from Flow to Solana.">
    <meta property="og:image" content="https://flovatar.com/images/share.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@flovatar">

    {{-- fonts: the ones the site already ships (Typekit korolev-condensed, local korolev-compressed, Google Staatliches / Roboto Condensed) --}}
    <link rel="stylesheet" href="https://use.typekit.net/dov2gwc.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&family=Staatliches&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ mix('css/portal.css') }}">
@if($siteChrome)
    <link rel="stylesheet" href="{{ \App\Support\SolanaLogin::asset('css/portal-site.css') }}">
@endif

    <script>
        window.PORTAL = @json($boot);
        // the site bundle expects these globals of the main layout
        var svgOpen = '', svgOpenFlobot = '', svgOpenAsteroid = '', svgClose = '', packPrice = 0, packPrice2 = 0, vipCookieVal = '';
        var dustEnabled = {{ config('flovatar.dustEnabled') ? 'true' : 'false' }};
    </script>
    <script src="{{ mix('js/portal.js') }}" defer></script>
@if($siteChrome)
    {{-- the navigation's wallet button (window.FlovatarWallet, docs/SOLANA-SITE.md §Wallet). fclGuard off: this page
         connects a real Flow wallet in step 2, so fcl.authenticate() must stay FCL's own. --}}
    <script>window.SOL_WALLET = @json(array_merge(\App\Support\SolanaLogin::bootstrap(), ['fclGuard' => false]));</script>
    <script src="{{ \App\Support\SolanaLogin::scriptUrl() }}" defer></script>
@endif
    <script src="{{ mix('js/app.js') }}" defer></script>
</head>
<body class="pt-body{{ config('app.banner') ? ' has-env-banner' : '' }}{{ $siteChrome ? ' pt-body--site'.\App\Support\SiteV2::bodyClass() : '' }}">
@include('partials.env-banner')
@if($siteChrome)
{{-- the site's navigation (logo, menu, Solana wallet, chain pill, burger). An Alpine scope of its own: the page's
     component below never sees it. No first-visit banner here: it floats over the bottom of the page, where this page
     has its buttons, and half of it is a link to this page. --}}
<div class="pt-site pt-site--nav" x-data data-portal-site="nav">
@include('partials.v2.navigation')
</div>
@endif

<div class="pt" x-data="portal" x-init="start()" x-bind:data-phase="phase" x-bind:class="{'is-ready': ready, 'is-mock': mock, 'is-compact': step > 1}">
    <div class="pt-sky" aria-hidden="true"><i></i><i></i><i></i></div>

@if(! $siteChrome)
    <header class="pt-top">
        <a class="pt-logo" href="https://flovatar.com" aria-label="Flovatar">
            <img src="/images/flovatar-logo.svg" alt="Flovatar" width="150" height="38">
        </a>
        <div class="pt-route" aria-label="From Flow to Solana">
            <span class="pt-chain pt-chain--flow">Flow</span>
            <svg viewBox="0 0 40 12" width="40" height="12" aria-hidden="true"><path d="M0 6h34M29 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
            <span class="pt-chain pt-chain--sol">Solana</span>
        </div>
        <a class="pt-top__link" href="#crossings">Your crossings</a>
    </header>
@endif

    <div class="pt-demo" x-show="mock" x-cloak role="status">
        <strong>Demo mode</strong>
        <span>Nothing is signed, paid or sent.</span>
        <a x-bind:href="exitDemoUrl()">Exit demo</a>
    </div>

@if($rehearsal)
    {{-- devnet rehearsal: say it before anything else (App\Support\PortalMode, docs/PORTAL.md § Rehearsal) --}}
    <div class="pt-rehearsal" role="note" data-portal-rehearsal="banner">
        <strong class="pt-rehearsal__title">Devnet simulation · Rehearsal</strong>
        <span class="pt-rehearsal__text">Nothing leaves your Flow wallet: you only sign to prove the items are yours, and you receive a copy on Solana devnet (the test network). The copies are not the real migration and are worth nothing. The real journey starts in January.</span>
    </div>
@endif

    <main class="pt-main">

        <div class="pt-hero">
@if($siteChrome)
            {{-- (the page's own header is gone: its "Your crossings" link sits beside the kicker) --}}
            <div class="pt-hero__top">
                <p class="pt-kicker">{{ $rehearsal ? 'The Meta Highway · Rehearsal on Solana devnet' : 'The Meta Highway · Flow to Solana' }}</p>
                <a class="pt-top__link" href="#crossings">Your crossings</a>
            </div>
@else
            <p class="pt-kicker">{{ $rehearsal ? 'The Meta Highway · Rehearsal on Solana devnet' : 'The Meta Highway · Flow to Solana' }}</p>
@endif
@if($rehearsal)
            <h1 class="pt-title">Rehearse the crossing</h1>
            <p class="pt-lede">Try the portal with your real Flovatars, Flobits, Flobots, Stardust Collectibles, sealed packs and ĐUST. Connect your Flow wallet (Flow Wallet or Dapper), sign once to prove they are yours, and a copy of each one arrives on Solana devnet, with the same art and traits. Your items stay where they are, on Flow.</p>
@else
            <h1 class="pt-title">Step through the portal</h1>
            <p class="pt-lede">A new porthole has opened on the Meta Highway. Take your Flovatars, Flobits, Flobots, Stardust Collectibles, sealed packs and ĐUST through it, from Flow to their new home on Solana. It is one-way for now.</p>
@endif
            <p class="pt-scam" role="note"><b>Stay safe:</b> this page is the only portal, at solana.flovatar.com. Flovatar will never DM you, ask for your seed phrase or private key, or ask you to send items or SOL to a person.@if($rehearsal) In this rehearsal your Flow wallet is only asked to sign in: if it ever shows a transaction that moves items, close it.@endif</p>
        </div>

        {{-- ============================================================ the portal (decorative) --}}
        <section class="pt-stage" aria-hidden="true" x-ref="stage">
            <div class="pt-stage__inner">
                {{-- is-gl-wait: the WebGL porthole (js/portal/porthole.js) is on its way; the script swaps it for is-gl, or
                     removes it and the flat ring below shows (no WebGL, context lost, ?gl=0) --}}
                <div class="pt-gate is-gl-wait" x-ref="gate">
                    <div class="pt-world pt-world--flow"><b>Flow</b><span>where they are</span></div>
                    <div class="pt-world pt-world--sol"><b>Solana</b><span>where they go</span></div>
                    <div class="pt-gate__glow"></div>
                    <div class="pt-gate__disc">
                        <svg class="pt-swirl pt-swirl--a" viewBox="-100 -100 200 200">
                            <circle r="100" fill="#1B0D49"/>
@foreach($arms as $a)
                            <path d="{{ $a['d'] }}" fill="{{ $a['fill'] }}"/>
@endforeach
                        </svg>
                        <svg class="pt-swirl pt-swirl--b" viewBox="-100 -100 200 200">
                            <circle r="100" fill="#180830"/>
@foreach($arms as $i => $a)
@if($i % 2 === 0)
                            <path d="{{ $a['d'] }}" fill="{{ $a['fill'] }}"/>
@endif
@endforeach
                        </svg>
                        <svg class="pt-swirl pt-swirl--c" viewBox="-100 -100 200 200">
                            <circle r="100" fill="#0E041F"/>
@foreach($arms as $i => $a)
@if($i % 2 === 1)
                            <path d="{{ $a['d'] }}" fill="{{ $a['fill'] }}"/>
@endif
@endforeach
                        </svg>
                        <div class="pt-gate__core"></div>
                    </div>
                    <div class="pt-gate__ring"></div>
                    <div class="pt-gate__ring pt-gate__ring--dash"></div>
                    <canvas class="pt-gate__sparks" x-ref="sparks"></canvas>
                    <canvas class="pt-gate__gl" x-ref="gl"></canvas>

                    <div class="pt-orbit">
                        <template x-for="o in orbiters" x-bind:key="o.key">
                            <div class="pt-orbiter" x-bind:class="'is-' + o.state" x-bind:style="'--a:' + o.angle + 'deg;--b:' + o.out + 'deg;--i:' + o.index">
                                <div class="pt-orbiter__chip" x-bind:class="'is-' + o.kind"><img x-bind:src="o.image" alt="" loading="lazy"></div>
                            </div>
                        </template>
                    </div>
                    <div class="pt-gate__more" x-show="orbitExtra > 0" x-cloak x-text="'+' + orbitExtra"></div>
                </div>

                <div class="pt-stage__info">
                    <p class="pt-stage__status"><span x-text="phaseText">The portal is waiting for a destination</span></p>
                    <p class="pt-stage__dest" x-show="destination" x-cloak>
                        <span>Destination</span> <b x-text="short(destination)"></b>
                    </p>
                </div>
            </div>
        </section>

        {{-- ============================================================ the four steps --}}
        <section class="pt-flow">
            <div class="pt-note pt-note--warn" x-show="!mock && apiState === 'down'" x-cloak role="status">
                <b>The portal is closed for a moment.</b>
                <span>You can get ready (steps 1 and 2), but nobody can cross until it reopens. This page keeps checking.</span>
                <span class="pt-note__actions">
                    <button type="button" class="pt-link" x-on:click="loadConfig()">Check again</button>
                    <a class="pt-link" x-bind:href="demoUrl()">See how it works (demo)</a>
                </span>
            </div>

            <ol class="pt-steps">

                {{-- ---------------------------------------------------- 1 destination --}}
                <li class="pt-step" data-step="1" x-bind:class="'is-' + stepState(1)">
                    <button type="button" class="pt-step__head" x-on:click="goto(1)" x-bind:disabled="step === 1 || !canGoto(1)" x-bind:aria-expanded="step === 1">
                        <span class="pt-step__num"><span>1</span></span>
                        <span class="pt-step__text">
                            <span class="pt-step__title">Choose your destination</span>
                            <span class="pt-step__sum" x-show="step !== 1 && sol.payer" x-cloak x-text="'Landing at ' + short(destination)"></span>
                        </span>
                        <span class="pt-step__edit" x-show="step !== 1 && canGoto(1)" x-cloak>Change</span>
                    </button>
                    <div class="pt-step__body" x-show="step === 1">
                        <div x-show="!sol.payer">

                            {{-- A. the default: a Solana account made right here with your email (Privy embedded wallet).
                                 Face ID / passkey is optional: sign-in link (devices with a platform authenticator) and an
                                 "Add Face ID" card after an email sign-in. --}}
                            <div class="pt-face" x-show="face.on" x-cloak x-bind:data-face-sdk="face.sdk" x-bind:data-face-stage="face.stage" x-on:pointerenter="faceWarm()" x-on:focusin="faceWarm()" x-on:touchstart.passive="faceWarm()">

                                <form class="pt-face__pane pt-faceform" x-show="face.stage === 'idle'" x-on:submit.prevent="faceSendCode()" novalidate data-face="email-form">
                                    <p class="pt-p pt-face__title"><b>Create your Solana account with email</b></p>
                                    <p class="pt-small pt-face__intro">No app to install, no seed phrase. Your Flovatars land in an account that is yours.</p>
                                    <label class="pt-label" for="pt-email">Your email</label>
                                    <input id="pt-email" class="pt-input pt-input--text" type="email" x-ref="faceEmail" x-model="face.email" x-on:input="face.error = ''"
                                           placeholder="you@example.com" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false">
                                    <button type="submit" class="pt-btn pt-btn--wide" data-face="send" x-bind:disabled="face.busy" x-text="face.busy ? 'Sending…' : 'Send code'"></button>
                                    <p class="pt-small">We email you a 6-digit code. New here or coming back, it is the same step.</p>
                                    <p class="pt-face__alt" x-show="face.passkey" x-cloak>
                                        <span>Already registered?</span>
                                        <button type="button" class="pt-link" data-face="signin" x-on:click="faceSignIn()" x-bind:disabled="face.busy" x-text="face.signing ? 'Waiting for Face ID…' : 'Sign in with Face ID / passkey'"></button>
                                    </p>
                                </form>

                                <form class="pt-face__pane pt-faceform" x-show="face.stage === 'code'" x-cloak x-on:submit.prevent="faceVerify()" novalidate data-face="code-form">
                                    <label class="pt-label" for="pt-code">The 6-digit code we sent to <b x-text="face.sent"></b></label>
                                    <input id="pt-code" class="pt-input pt-input--code" type="text" x-ref="faceCode" x-model="face.code"
                                           x-on:input="face.error = ''; if (String(face.code).replace(/\D/g, '').length === 6) { faceVerify() }"
                                           placeholder="000000" maxlength="6" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code">
                                    <button type="submit" class="pt-btn pt-btn--wide" x-bind:disabled="face.busy" x-text="face.busy ? 'Checking…' : 'Continue'"></button>
                                    <p class="pt-small pt-face__links">
                                        <button type="button" class="pt-link" x-on:click="faceSendCode()" x-bind:disabled="face.busy">Send a new code</button>
                                        <button type="button" class="pt-link" x-on:click="faceBack()" x-bind:disabled="face.busy">Use another email</button>
                                    </p>
                                </form>

                                <div class="pt-loading" x-show="face.stage === 'wallet' || face.stage === 'restoring'" x-cloak>
                                    <span class="pt-spin"></span> <span x-text="face.fresh ? 'Creating your Solana account…' : 'Opening your Solana account…'"></span>
                                </div>

                                <div class="pt-face__pane" x-show="face.stage === 'stuck'" x-cloak>
                                    <button type="button" class="pt-btn pt-btn--wide" x-on:click="faceFinish(false, 'email')">Try again</button>
                                    <button type="button" class="pt-link pt-face__back" x-on:click="faceSignOut()">Start over</button>
                                </div>

                                <p class="pt-error" x-show="face.error" x-cloak x-text="face.error" role="alert"></p>
                            </div>

                            {{-- B. second choice: an existing Solana wallet --}}
                            <div class="pt-have" x-show="!face.on || face.stage === 'idle'" x-bind:class="{'is-open': walletsOpen || !face.on, 'is-only': !face.on}">
                                <button type="button" class="pt-have__toggle" x-show="face.on" x-cloak x-on:click="walletsOpen = !walletsOpen" x-bind:aria-expanded="walletsOpen">
                                    <span class="pt-have__title">I already have a Solana wallet</span>
                                    <span class="pt-have__marks" aria-hidden="true"><i class="is-phantom">P</i><i class="is-solflare">S</i><i class="is-backpack">B</i></span>
                                    <svg class="pt-have__chev" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
                                </button>
                                <div class="pt-have__body" x-show="walletsOpen || !face.on">
                                    <p class="pt-p" x-show="!face.on">Connect the Solana wallet that will welcome your Flovatars. It also pays the small Solana cost of the trip, in SOL.</p>
                                    <p class="pt-small" x-show="face.on" x-cloak>Connect Phantom, Solflare or Backpack. Your wallet welcomes your Flovatars and pays the small Solana cost of the trip, in SOL. You can also send them to another address.</p>
                                    <p class="pt-small" x-show="touch && !anyWallet" x-cloak>On a phone, open this page inside your wallet app:</p>
                                    <div class="pt-wallets">
                                        <template x-for="w in wallets" x-bind:key="w.id">
                                            <div class="pt-wallet-slot">
                                                <button type="button" class="pt-wallet" x-show="!w.deeplink" x-bind:class="{'is-on': w.installed, 'is-busy': w.busy}" x-on:click="connectSolana(w.id)" x-bind:disabled="w.busy">
                                                    <span class="pt-wallet__mark" x-bind:class="'is-' + w.id" x-text="w.name.charAt(0)"></span>
                                                    <span class="pt-wallet__name" x-text="w.busy ? 'Opening…' : 'Connect ' + w.name"></span>
                                                    <span class="pt-wallet__state" x-text="w.installed ? 'Ready' : 'Not installed'"></span>
                                                </button>
                                                <a class="pt-wallet is-on" x-show="w.deeplink" x-bind:href="w.deeplink">
                                                    <span class="pt-wallet__mark" x-bind:class="'is-' + w.id" x-text="w.name.charAt(0)"></span>
                                                    <span class="pt-wallet__name" x-text="'Open in ' + w.name"></span>
                                                    <span class="pt-wallet__state">App</span>
                                                </a>
                                                <a class="pt-link pt-wallet__get" x-show="!w.installed && !w.deeplink" x-bind:href="w.site" target="_blank" rel="noopener" x-text="'Get ' + w.name"></a>
                                            </div>
                                        </template>
                                    </div>
                                    <button type="button" class="pt-btn pt-btn--ghost pt-btn--wide" x-show="mock" x-cloak x-on:click="useDemoSolana()">Use a demo Solana wallet</button>
                                    <p class="pt-error" x-show="sol.error" x-cloak x-text="sol.error" role="alert"></p>
                                    <p class="pt-small">Connecting only shares your address. The one thing your Solana wallet will be asked to approve is a single SOL payment in step 3.</p>
                                </div>
                            </div>
                        </div>

                        <div x-show="sol.payer" x-cloak>
                            <div class="pt-id" x-bind:class="{'pt-id--face': isFace}">
                                <span class="pt-wallet__mark is-privy" x-show="isFace">{!! $faceIcon !!}</span>
                                <span class="pt-wallet__mark" x-show="!isFace" x-bind:class="'is-' + sol.wallet" x-text="solWalletName.charAt(0)"></span>
                                <span class="pt-id__text">
                                    <b x-text="isFace ? 'Your Solana account' : solWalletName + ' connected'"></b>
                                    <span class="pt-mono" x-text="sol.payer"></span>
                                    <span class="pt-id__sub" x-show="isFace && sol.email" x-text="sol.email"></span>
                                </span>
                                <button type="button" class="pt-link" x-on:click="disconnectSolana()" x-text="isFace ? 'Sign out' : 'Disconnect'"></button>
                            </div>
@if($siteChrome)
                            {{-- the menu's wallet button shows another account than this crossing uses (docs/PORTAL.md § Site navigation) --}}
                            <p class="pt-small pt-sitenote" x-show="siteOther" x-cloak role="note" data-portal-site="other-account">The menu at the top shows another account (<span class="pt-mono" x-text="short(siteOther)"></span>): the one connected to the site. This crossing uses the account above.</p>
@endif

                            {{-- optional, after an email sign-in only: never blocks, Skip is remembered on this device --}}
                            <div class="pt-offer" x-show="isFace && (face.offer || face.offerDone)" x-cloak data-face="offer">
                                <template x-if="face.offer">
                                    <div>
                                        <p class="pt-p"><b>Add Face ID for faster sign-in next time</b></p>
                                        <p class="pt-small">Your device unlocks your account with your face, fingerprint or PIN. Optional: your email code always works.</p>
                                        <div class="pt-offer__actions">
                                            <button type="button" class="pt-btn" data-face="save" x-on:click="faceSave()" x-bind:disabled="face.offerBusy" x-text="face.offerBusy ? 'Waiting for Face ID…' : 'Add Face ID'"></button>
                                            <button type="button" class="pt-link" data-face="skip" x-on:click="faceSkipPasskey()" x-bind:disabled="face.offerBusy">Skip</button>
                                        </div>
                                        <p class="pt-error" x-show="face.offerError" x-text="face.offerError" role="alert"></p>
                                    </div>
                                </template>
                                <p class="pt-small" x-show="face.offerDone" role="status">Face ID added. Next time, sign in with one tap.</p>
                            </div>

                            <ul class="pt-ticks" x-show="isFace">
                                <li><b>It is yours.</b> You get back in with a code sent to your email (or Face ID, if you add it).</li>
                                <li><b>Your Flovatars land here.</b> It also pays the small Solana cost of the trip.</li>
                                <li><b>You are not locked in.</b> You can move it into Phantom later.</li>
                            </ul>

                            <p class="pt-p" x-show="!isFace && !sol.useOther">Your Flovatars and Flobits will land in this wallet.</p>

                            <button type="button" class="pt-link pt-other__toggle" x-show="!isFace" x-on:click="toggleOther()" x-bind:aria-expanded="sol.useOther"
                                    x-text="sol.useOther ? 'Send them to this wallet instead' : 'Send them to a different Solana address'"></button>
                            <div class="pt-other" x-show="sol.useOther && !isFace" x-cloak>
                                <label class="pt-label" for="pt-other">Solana wallet address that receives your items</label>
                                <input id="pt-other" class="pt-input pt-mono" type="text" x-ref="otherInput" x-model="sol.other" x-on:input="sol.otherError = ''" x-on:keydown.enter.prevent="confirmDestination()"
                                       placeholder="Paste a Solana wallet address" autocomplete="off" autocapitalize="off" spellcheck="false">
                                <p class="pt-error" x-show="sol.otherError" x-cloak x-text="sol.otherError" role="alert"></p>
                                <p class="pt-small">Your connected wallet still pays the Solana cost. Check this address twice: it cannot be changed after the crossing.</p>
                            </div>

                            <button type="button" class="pt-btn pt-btn--wide" x-on:click="confirmDestination()">Continue</button>
                        </div>
                    </div>
                </li>

                {{-- ---------------------------------------------------- 2 travellers --}}
                <li class="pt-step" data-step="2" x-bind:class="'is-' + stepState(2)">
                    <button type="button" class="pt-step__head" x-on:click="goto(2)" x-bind:disabled="step === 2 || !canGoto(2)" x-bind:aria-expanded="step === 2">
                        <span class="pt-step__num"><span>2</span></span>
                        <span class="pt-step__text">
                            <span class="pt-step__title">Step into the portal</span>
                            <span class="pt-step__sum" x-show="step > 2 && !plan.empty" x-cloak x-text="planLines.join(', ')"></span>
                        </span>
                        <span class="pt-step__edit" x-show="step > 2 && canGoto(2)" x-cloak>Change</span>
                    </button>
                    <div class="pt-step__body" x-show="step === 2" x-cloak>

                        <div x-show="!flow.addr">
@if($rehearsal)
                            <p class="pt-p">Connect your Flow wallet (Flow mainnet) and sign in. That signature proves the items are yours: it is not a transaction, nothing moves and nothing is locked.</p>
                            <button type="button" class="pt-btn pt-btn--wide" x-on:click="connectFlow()" x-bind:disabled="flow.busy" x-text="flow.busy ? 'Opening your wallet…' : 'Connect and sign with Flow Wallet or Dapper'"></button>
@else
                            <p class="pt-p">Connect your Flow wallet to see who can travel.</p>
                            <button type="button" class="pt-btn pt-btn--wide" x-on:click="connectFlow()" x-bind:disabled="flow.busy" x-text="flow.busy ? 'Opening your wallet…' : 'Connect Flow wallet'"></button>
@endif
                            <button type="button" class="pt-btn pt-btn--ghost pt-btn--wide" x-show="mock" x-on:click="useDemoWallet()">Use a demo Flow wallet</button>
                            <p class="pt-error" x-show="flow.error" x-cloak x-text="flow.error" role="alert"></p>
@if($rehearsal)
                            <div class="pt-note" role="note" data-portal-rehearsal="wallets">
                                <b>Flow Wallet and Dapper only.</b>
                                <span><b>Used Blocto?</b> Blocto has shut down and cannot sign any more. If you already moved your account to Flow Wallet, connect Flow Wallet. An account that can only be opened with Blocto cannot take part until it is moved to <a class="pt-link" href="https://wallet.flow.com" target="_blank" rel="noopener">Flow Wallet</a>: the real migration will ask for the same.</span>
                            </div>
@endif
                        </div>

                        <div x-show="flow.addr">
                            <div class="pt-id pt-id--slim">
                                <span class="pt-wallet__mark is-flow">F</span>
                                <span class="pt-id__text">
                                    <b x-text="flow.wallet === 'demo' ? 'Demo Flow wallet' : 'Flow wallet connected'"></b>
                                    <span class="pt-mono" x-text="flow.addr"></span>
                                </span>
                                <button type="button" class="pt-link" x-on:click="disconnectFlow()">Switch</button>
                            </div>

@if($rehearsal)
                            {{-- the signed proof of ownership (FCL account-proof, checked by the portal service on Flow mainnet) --}}
                            <div class="pt-proof" x-bind:class="'is-' + proof.state" data-portal-rehearsal="proof">
                                <p class="pt-ok" x-show="proved" x-cloak role="status"><b>Ownership proved.</b> <span x-text="proofText"></span> Nothing left your wallet.</p>
                                <p class="pt-loading" x-show="proof.state === 'checking'" x-cloak><span class="pt-spin"></span> Checking your signature on Flow mainnet…</p>
                                <p class="pt-loading" x-show="proof.state === 'signing'" x-cloak><span class="pt-spin"></span> Sign in your Flow wallet…</p>
                                <div x-show="!proved && (proof.state === 'needed' || proof.state === 'error' || proof.state === 'idle')" x-cloak>
                                    <p class="pt-p">Sign in your Flow wallet to prove these items are yours. It is a signature, not a transaction: nothing moves.</p>
                                    <button type="button" class="pt-btn pt-btn--wide" x-on:click="signProof()">Sign to prove they're yours</button>
                                </div>
                                <p class="pt-error" x-show="proof.error" x-cloak x-text="proof.error" role="alert"></p>
                                <div class="pt-note pt-note--warn" x-show="gateClosed" x-cloak role="status">
                                    <b>Not open to everyone yet.</b>
                                    <span>This rehearsal is open to invited Flow accounts first. Your items are safe in your wallet; come back when it opens.</span>
                                </div>
                            </div>

                            <div class="pt-note" x-show="isDapper" x-cloak data-portal-rehearsal="dapper">
                                <b>Dapper works for this rehearsal.</b>
                                <span>Here Dapper only signs in, so you can try everything. For the real migration, items leave Flow with a transaction, and Dapper must approve that transaction first: until it does, Dapper accounts may need to move their items to Flow Wallet. We will tell you when that is settled.</span>
                            </div>
@else
                            <div class="pt-note pt-note--warn" x-show="isDapper" x-cloak>
                                <b>This portal works with Flow Wallet.</b>
                                <span>Dapper Wallet cannot send this kind of transaction. Switch to a Flow Wallet account to travel.</span>
                            </div>
@endif

                            <div class="pt-loading" x-show="items.loading && !items.loaded" x-cloak>
                                <span class="pt-spin"></span> Looking for your Flovatars and Flobits…
                            </div>

                            <div class="pt-note" x-show="items.error" x-cloak>
                                <span x-text="items.error"></span>
                                <span class="pt-note__actions"><button type="button" class="pt-link" x-on:click="loadItems()">Try again</button></span>
                            </div>

                            <div class="pt-empty" x-show="items.loaded && !tabs.some((t) => t.count > 0)" x-cloak>
                                <b>Nothing to carry in this wallet.</b>
                                <span>Items listed for sale stay in the marketplace: remove the listing first. Or switch to another wallet.</span>
                            </div>

                            <div x-show="items.loaded && tabs.some((t) => t.count > 0) && (rehearsal || !isDapper)" x-cloak>
                                <p class="pt-p">Pick who travels: up to <b x-text="maxItems"></b> items per crossing, plus any amount of ĐUST. Flobits worn by a Flovatar travel with it. TerraKit Island and FUB vouchers cross for free: Flovatar pays their Solana cost.</p>

                                <div class="pt-tabs" role="tablist">
                                    <template x-for="t in tabs" x-bind:key="t.key">
                                        <button type="button" role="tab" class="pt-tab" x-bind:class="{'is-on': tab === t.key, 'is-closed': t.open === false}" x-bind:aria-selected="tab === t.key" x-on:click="tab = t.key" x-bind:data-tab="t.key">
                                            <span class="pt-tab__label" x-text="t.label"></span> <span x-text="t.dust ? (t.count ? dustText : '0') : t.count"></span>
                                        </button>
                                    </template>
                                    <span class="pt-tabs__tools">
                                        <button type="button" class="pt-link" x-show="tab !== 'dust' && tabOpen" x-on:click="pickAll()">Select all</button>
                                        <button type="button" class="pt-link" x-show="plan.count" x-on:click="clearPicks()">Clear</button>
                                    </span>
                                </div>

                                <div class="pt-grid" x-show="tab === 'flovatars'">
                                    <template x-for="f in items.flovatars" x-bind:key="f.id">
                                        <button type="button" class="pt-card" x-bind:class="{'is-picked': isPicked('flovatars', f.id)}" x-bind:aria-pressed="isPicked('flovatars', f.id)" x-on:click="toggle('flovatars', f.id)">
                                            <span class="pt-card__art"><img x-bind:src="f.image" x-bind:alt="f.name" loading="lazy"></span>
                                            <span class="pt-card__name" x-text="f.name"></span>
                                            <span class="pt-card__sub" x-text="f.named ? '#' + f.id : 'Flovatar'"></span>
                                            <span class="pt-card__riders" x-show="f.equipped.length">
                                                <template x-for="e in f.equipped" x-bind:key="e.slot">
                                                    <span class="pt-rider" x-bind:title="e.slot"><img x-bind:src="e.image" x-bind:alt="e.slot" loading="lazy"></span>
                                                </template>
                                                <span class="pt-card__ridertext" x-text="'+' + f.equipped.length + (f.equipped.length === 1 ? ' Flobit' : ' Flobits')"></span>
                                            </span>
                                            <span class="pt-card__tick" aria-hidden="true"></span>
                                        </button>
                                    </template>
                                    <p class="pt-grid__empty" x-show="!items.flovatars.length">No Flovatars in this wallet.</p>
                                </div>

                                <div class="pt-grid pt-grid--small" x-show="tab === 'flobits'" x-cloak>
                                    <template x-for="b in items.flobits" x-bind:key="b.id">
                                        <button type="button" class="pt-card pt-card--flobit" x-bind:class="[isPicked('flobits', b.id) ? 'is-picked' : '', 'is-' + b.rarity]" x-bind:aria-pressed="isPicked('flobits', b.id)" x-on:click="toggle('flobits', b.id)">
                                            <span class="pt-card__art"><img x-bind:src="b.image" x-bind:alt="b.name" loading="lazy"></span>
                                            <span class="pt-card__name" x-text="b.name"></span>
                                            <span class="pt-card__sub" x-text="b.category + ' #' + b.id"></span>
                                            <span class="pt-card__tick" aria-hidden="true"></span>
                                        </button>
                                    </template>
                                    <p class="pt-grid__empty" x-show="!items.flobits.length">No loose Flobits in this wallet.</p>
                                </div>

                                <p class="pt-note" x-show="!tabOpen" x-cloak role="status">These cannot cross on this test portal yet: their Solana side opens with the next program update. They stay safely in your Flow wallet until then.</p>
                                <p class="pt-small" x-show="tab === 'flobits' && tabs[1].note" x-cloak x-text="tabs[1].note + ' here (marked sponsored): they become Island / FUB vouchers on Solana.'"></p>

                                <div class="pt-grid pt-grid--small" x-show="tab === 'flobots' || tab === 'collectibles' || tab === 'packs'" x-cloak>
                                    <template x-for="b in (tab === 'flobots' ? items.flobots : (tab === 'collectibles' ? items.collectibles : (tab === 'packs' ? items.packs : [])))" x-bind:key="tab + b.id">
                                        <button type="button" class="pt-card pt-card--flobit pt-card--text" x-bind:class="[isPicked(tab, b.id) ? 'is-picked' : '', b.known === false || !tabOpen ? 'is-off' : '']" x-bind:aria-pressed="isPicked(tab, b.id)" x-bind:disabled="b.known === false || !tabOpen" x-on:click="toggle(tab, b.id)">
                                            <span class="pt-card__art pt-card__art--kind" x-text="tab === 'flobots' ? 'BOT' : (tab === 'collectibles' ? 'ĐC' : 'PACK')"></span>
                                            <span class="pt-card__name" x-text="b.name"></span>
                                            <span class="pt-card__sub" x-text="b.sub"></span>
                                            <span class="pt-card__tick" aria-hidden="true"></span>
                                        </button>
                                    </template>
                                    <p class="pt-grid__empty" x-show="tab === 'flobots' && !items.flobots.length">No Flobots in this wallet.</p>
                                    <p class="pt-grid__empty" x-show="tab === 'collectibles' && !items.collectibles.length">No Stardust Collectibles in this wallet.</p>
                                    <p class="pt-grid__empty" x-show="tab === 'packs' && !items.packs.length">No sealed packs in this wallet.</p>
                                    <p class="pt-small" x-show="tab === 'packs' && items.packs.length">A sealed pack crosses sealed; you open it on Solana and its Flobits appear there.</p>
                                    <p class="pt-note" x-show="items.more === 'error'">We could not read your Flobots, collectibles and packs right now. <button type="button" class="pt-link" x-on:click="loadItems()">Try again</button></p>
                                </div>

                                <div class="pt-dust" x-show="tab === 'dust'" x-cloak>
                                    <label class="pt-label" for="pt-dust-amount">How much ĐUST crosses</label>
                                    <div class="pt-dust__row">
                                        <input id="pt-dust-amount" class="pt-input" type="text" inputmode="decimal" autocomplete="off" placeholder="0.0" x-model.trim="picked.dust" x-on:input="resetPay()" x-bind:disabled="locked || !tabOpen" data-dust>
                                        <span class="pt-dust__unit">ĐUST</span>
                                        <button type="button" class="pt-btn pt-btn--s pt-btn--ghost" x-on:click="setDustMax()" x-bind:disabled="locked || !tabOpen">Max</button>
                                    </div>
@if($rehearsal)
                                    <p class="pt-small" x-show="!(items.dustEpoch && items.dustEpoch.claimed) && !(items.dustEpoch && items.dustEpoch.daily)">The rehearsal copies the ĐUST this account held when it started: <b x-text="dustText"></b> ĐUST, once per Flow account. It arrives on Solana devnet as test ĐUST. ĐUST does not count toward the <span x-text="maxItems"></span>-item limit.</p>
                                    <p class="pt-small" x-show="!(items.dustEpoch && items.dustEpoch.claimed) && items.dustEpoch && items.dustEpoch.daily" x-cloak>Test allowance: every Flow account can copy up to <b x-text="dustText"></b> ĐUST per day, whatever it holds. The allowance renews every day at 00:00 UTC. It arrives on Solana devnet as test ĐUST. ĐUST does not count toward the <span x-text="maxItems"></span>-item limit.</p>
                                    <p class="pt-small" x-show="items.dustEpoch && items.dustEpoch.claimed && !items.dustEpoch.daily" x-cloak>The ĐUST of this account was already copied in this rehearsal (once per Flow account).</p>
                                    <p class="pt-small" x-show="items.dustEpoch && items.dustEpoch.claimed && items.dustEpoch.daily" x-cloak>This account already copied its ĐUST today. The allowance renews at 00:00 UTC.</p>
@else
                                    <p class="pt-small">This wallet holds <b x-text="dustText"></b> ĐUST. The exact amount arrives on Solana (8 decimals, no rounding), released from the portal's ĐUST reserve. ĐUST does not count toward the <span x-text="maxItems"></span>-item limit.</p>
@endif
                                    <p class="pt-error" x-show="dustProblem" x-text="dustProblem" role="alert"></p>
                                </div>

                                <p class="pt-hint" x-show="limitHint" x-cloak role="status"><b x-text="maxItems"></b> is the limit for one crossing. You can cross again right after.</p>

                                <div class="pt-bar">
                                    <span class="pt-bar__count"><b x-text="plan.count"></b> / <span x-text="maxItems"></span> selected<span x-show="plan.dust" x-text="' + ' + dustPickedText + ' ĐUST'"></span></span>
                                    <button type="button" class="pt-btn" x-on:click="toSummary()" x-bind:disabled="plan.empty || (rehearsal && (!proved || gateClosed))"
                                            x-text="plan.empty ? 'Pick at least one' : (rehearsal && !proved ? 'Sign above to continue' : 'Continue with ' + planLines.join(', '))"></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>

                {{-- ---------------------------------------------------- 3 cross --}}
                <li class="pt-step" data-step="3" x-bind:class="'is-' + stepState(3)">
                    <button type="button" class="pt-step__head" x-on:click="goto(3)" x-bind:disabled="step === 3 || !canGoto(3)" x-bind:aria-expanded="step === 3">
                        <span class="pt-step__num"><span>3</span></span>
                        <span class="pt-step__text">
                            <span class="pt-step__title">{{ $rehearsal ? 'Pay and prove' : 'Cross' }}</span>
                            <span class="pt-step__sum" x-show="step > 3" x-cloak>{{ $rehearsal ? 'Proved: copies on their way' : 'Sent through the portal' }}</span>
                        </span>
                    </button>
                    <div class="pt-step__body" x-show="step === 3" x-cloak>

                        <div class="pt-thumbs">
                            <template x-for="c in [...plan.flovatars, ...plan.flobits]" x-bind:key="c.kind + c.id">
                                <span class="pt-thumb" x-bind:class="'is-' + c.kind" x-bind:title="c.name"><img x-bind:src="c.image" x-bind:alt="c.name" loading="lazy"></span>
                            </template>
                        </div>

                        <dl class="pt-sum">
                            <div><dt>Travelling</dt><dd><b x-text="planLines.join(', ')"></b><span x-show="plan.riders" x-text="' (' + plan.riders + (plan.riders === 1 ? ' worn by a Flovatar)' : ' worn by Flovatars)')"></span></dd></div>
                            <div><dt>From</dt><dd>{{ $rehearsal ? 'Flow mainnet wallet (they stay there)' : 'Flow wallet' }} <span class="pt-mono" x-text="flow.addr"></span></dd></div>
                            <div><dt>To</dt><dd>{{ $rehearsal ? 'Solana devnet address (copies)' : 'Solana address' }} <span class="pt-mono pt-break" x-text="destination"></span><em x-show="destinationIsOther"> (not your connected wallet)</em></dd></div>
                            <div>
                                <dt>Solana cost</dt>
                                <dd>
                                    <span x-show="pay.status === 'quoting'"><span class="pt-spin pt-spin--s"></span> Working out the price…</span>
                                    <span x-show="priceText"><b x-text="priceText + ' SOL'"></b>, <span x-text="isFace ? 'paid from' : 'paid by'"></span> <span x-text="solWalletName"></span> <span class="pt-mono" x-text="short(sol.payer)"></span></span>
                                    <span x-show="pay.sponsored" x-cloak><b>Free</b>: Flovatar pays the Solana cost of TerraKit vouchers.</span>
                                    <span x-show="pay.status === 'error'" x-text="pay.error"></span>
                                    <button type="button" class="pt-link" x-show="pay.status === 'error'" x-on:click="requestQuote()">Try again</button>
                                </dd>
                            </div>
                        </dl>
                        <p class="pt-small" x-show="priceText">It pays for creating your items on Solana. Whatever is not used comes back <span x-text="isFace ? 'to your account' : 'to the paying wallet'"></span> automatically.<span x-show="plan.byKind.island || plan.byKind.fub"> TerraKit vouchers are free (Flovatar pays for them).</span></p>
                        <p class="pt-small" x-show="isTestSol && !mock && !paid && !isFace" x-cloak>Test run on Solana <span x-text="cluster"></span>: switch your Solana wallet to <b x-text="cluster"></b> before you pay (Phantom: Settings, Developer settings, Testnet mode, Solana Devnet).</p>

@if($rehearsal)
                        <div class="pt-oneway" role="note">
                            <b>A rehearsal: nothing leaves Flow.</b>
                            <span>Your items stay in your Flow wallet. A copy of each one is created on Solana devnet, the test network: it is not the real migration, it is worth nothing, and it may be reset after the rehearsal. The test SOL you pay is not real money either.</span>
                        </div>

                        <label class="pt-check" x-bind:class="{'is-locked': locked}">
                            <input type="checkbox" x-model="agree" x-bind:disabled="locked">
                            <span>I understand: this is a rehearsal. My items stay on Flow, and the copies on Solana devnet are test items.</span>
                        </label>
@else
                        <div class="pt-oneway" role="note">
                            <b>One way, for now.</b>
                            <span>Once they cross, your items live on Solana. There is no way back to Flow today. Check the Solana address above: it cannot be changed afterwards.</span>
                        </div>

                        <label class="pt-check" x-bind:class="{'is-locked': locked}">
                            <input type="checkbox" x-model="agree" x-bind:disabled="locked">
                            <span>I understand: this is one-way for now, and the Solana address cannot be changed.</span>
                        </label>
@endif

                        {{-- a Solana account is new, so it is empty: one clear "Add SOL" step before paying --}}
                        <div class="pt-addsol" x-show="pay.short && !paid && isFace" x-cloak data-addsol>
                            <div class="pt-addsol__head">
                                <b>First, add SOL to your account</b>
                                <span>Your new account holds <span x-text="solBalanceText || '0'"></span> SOL. Add at least <b x-text="needText + ' SOL'"></b>: you pay <b x-text="priceText + ' SOL'"></b>, and <b x-text="keepText + ' SOL'"></b> must stay in the account, because Solana requires every account to keep a small minimum balance (the "rent-exempt minimum") and to pay its own network fee. That part stays yours.</span>
                            </div>
                            <button type="button" class="pt-btn pt-btn--wide" x-show="canFaucet" x-on:click="getTestSol()" x-bind:disabled="add.busy" x-text="add.busy ? 'Sending test SOL…' : 'Get test SOL (free)'"></button>
                            <p class="pt-small" x-show="canFaucet">This is a test run on Solana <span x-text="cluster"></span>: test SOL is free and worth nothing. Up to 3 top-ups per account per day.</p>
                            <button type="button" class="pt-btn pt-btn--wide" x-show="canFund" x-on:click="fundAccount()" x-bind:disabled="add.busy" x-text="add.busy ? 'Opening…' : 'Add SOL with card or Apple Pay'"></button>
                            <div class="pt-addr">
                                <span class="pt-small" x-text="isTestSol ? 'Or send ' + cluster + ' SOL to your account yourself:' : (canFund ? 'Or send SOL to your account from an exchange or another wallet:' : 'Send SOL to your account from an exchange or another wallet:')"></span>
                                <span class="pt-addr__row">
                                    <span class="pt-mono" x-text="sol.payer"></span>
                                    <button type="button" class="pt-btn pt-btn--s pt-btn--ghost" x-on:click="copyAddress()" x-text="copied ? 'Copied' : 'Copy'"></button>
                                </span>
                            </div>
                            <p class="pt-small" x-show="add.note" x-text="add.note" role="status"></p>
                            <p class="pt-error" x-show="add.error" x-text="add.error" role="alert"></p>
                            <span class="pt-note__actions"><button type="button" class="pt-link" x-on:click="checkSol()">I added SOL: check again</button></span>
                        </div>

                        <div class="pt-note pt-note--warn" x-show="pay.short && !paid && !isFace" x-cloak role="alert">
                            <b x-text="'Not enough SOL: the wallet must hold ' + needText + ' SOL (you pay ' + priceText + ')'"></b>
                            <span>Your paying wallet (<span x-text="solWalletName"></span>) holds <span x-text="solBalanceText"></span> SOL. The extra <span x-text="keepText"></span> SOL is not charged: Solana requires every wallet to keep a small minimum balance (rent-exempt minimum) plus its network fee after paying.
                                <span x-show="isTestSol">This is Solana <span x-text="cluster"></span>: get free test SOL from <a class="pt-link" href="https://faucet.solana.com" target="_blank" rel="noopener">faucet.solana.com</a>.</span>
                                <span x-show="!isTestSol">Buy SOL in your wallet or send some to it from another wallet or an exchange.</span>
                            </span>
                            <span class="pt-note__actions"><button type="button" class="pt-link" x-on:click="checkSol()">I added SOL: check again</button></span>
                        </div>

                        <div class="pt-note pt-note--warn" x-show="wrongFlowWallet" x-cloak role="alert">
                            <b>Different Flow wallet.</b>
                            <span>This crossing was paid for the Flow wallet <span class="pt-mono" x-text="crossing ? crossing.flow : ''"></span>. Switch back to it in step 2 to {{ $rehearsal ? 'prove your items' : 'send your travellers' }}.</span>
                        </div>

                        <ol class="pt-acts">
                            <li class="pt-act" x-bind:class="{'is-done': paid, 'is-now': !paid}">
                                <span class="pt-act__n">A</span>
                                <div class="pt-act__main">
                                    <p class="pt-act__done" x-show="pay.sponsored" x-cloak>Nothing to pay: Flovatar sponsors TerraKit vouchers.</p>
                                    <button type="button" class="pt-btn pt-btn--wide" x-show="!paid" x-on:click="payNow()" x-bind:disabled="!canPay">
                                        <span x-show="pay.status === 'wallet'" x-text="isFace ? 'Paying…' : 'Approve in your Solana wallet…'"></span>
                                        <span x-show="pay.status === 'confirming'">Confirming your payment…</span>
                                        <span x-show="pay.status !== 'wallet' && pay.status !== 'confirming'" x-text="priceText ? 'Pay ' + priceText + ' SOL' : 'Pay the Solana cost'"></span>
                                    </button>
                                    <p class="pt-ok" x-show="add.note && !paid && !pay.short && isFace" x-cloak x-text="add.note" role="status"></p>
                                    <p class="pt-small" x-show="isFace && !paid && !pay.short && pay.status === 'ready'" x-cloak>Pressing the button pays straight from your account: there is no second prompt.</p>
                                    <p class="pt-act__done" x-show="paid && !pay.sponsored" x-cloak>
                                        <span x-text="'Paid ' + priceText + ' SOL'"></span>
                                        <a class="pt-link" x-show="depositUrl" x-bind:href="depositUrl" target="_blank" rel="noopener">receipt</a>
                                    </p>
                                    <p class="pt-error" x-show="pay.error && step === 3" x-cloak role="alert">
                                        <span x-text="pay.error"></span>
                                        <button type="button" class="pt-link" x-show="pay.status === 'confirming'" x-on:click="settleDeposit()">Check again</button>
                                    </p>
                                </div>
                            </li>
                            <li class="pt-act" x-bind:class="{'is-now': paid, 'is-wait': !paid}">
                                <span class="pt-act__n">B</span>
                                <div class="pt-act__main">
@if($rehearsal)
                                    {{-- rehearsal: no Flow transaction. The signed proof (step 2) goes to the service, which re-reads the
                                         items on Flow mainnet and starts the copies (POST /claim). An expired signature = sign again first. --}}
                                    <button type="button" class="pt-btn pt-btn--wide pt-btn--go" x-on:click="send()" x-bind:disabled="!canSend || proof.state === 'signing' || proof.state === 'checking'" data-portal-rehearsal="prove">
                                        <span x-show="tx.status === 'pending'">Checking your items on Flow…</span>
                                        <span x-show="tx.status !== 'pending' && proofStale" x-text="proof.state === 'signing' ? 'Sign in your Flow wallet…' : (proof.state === 'checking' ? 'Checking your signature…' : 'Sign again in your Flow wallet')"></span>
                                        <span x-show="tx.status !== 'pending' && !proofStale">Prove they're yours</span>
                                    </button>
                                    <p class="pt-small" x-show="paid && tx.status === 'idle' && !proofStale" x-cloak>Uses the signature you gave in step 2: no transaction, nothing leaves your Flow wallet. The portal checks your items on Flow mainnet, then the copies are created on Solana devnet. Prove within <span x-text="expiryHours"></span> hours, or the payment is refunded.</p>
                                    <p class="pt-small" x-show="paid && proofStale" x-cloak>Your signature from step 2 has expired (it lasts 30 minutes). Sign again: it is only a signature.</p>
                                    <p class="pt-error" x-show="proof.error && step === 3" x-cloak x-text="proof.error" role="alert"></p>
@else
                                    <button type="button" class="pt-btn pt-btn--wide pt-btn--go" x-on:click="send()" x-bind:disabled="!canSend">
                                        <span x-show="tx.status === 'wallet'">Approve in your Flow wallet…</span>
                                        <span x-show="tx.status === 'pending'">Entering the portal…</span>
                                        <span x-show="tx.status !== 'wallet' && tx.status !== 'pending'">Send through the portal</span>
                                    </button>
@endif
                                    <p class="pt-small" x-show="!paid">Opens once the Solana cost is paid.</p>
                                    <p class="pt-small" x-show="pay.sponsored && !agree" x-cloak>Tick the box above first.</p>
@if(! $rehearsal)
                                    <p class="pt-small" x-show="paid && tx.status === 'idle'" x-cloak>One approval in your Flow wallet. Then your travellers are on their way. Send within <span x-text="expiryHours"></span> hours, or the payment is refunded.</p>
                                    <p class="pt-small" x-show="tx.status === 'pending'" x-cloak>Keep this page open. <a class="pt-link" x-show="!mock && tx.id" x-bind:href="flowTxUrl(tx.id)" target="_blank" rel="noopener">Follow the Flow transaction</a></p>
@endif
                                    <p class="pt-error" x-show="tx.status === 'error'" x-cloak role="alert">
                                        <span x-text="tx.error"></span>
                                        <span x-show="paid && !rehearsal"> Your payment is kept: you can send again.</span>
                                    </p>
                                    <p class="pt-small" x-show="lowFlow && paid" x-cloak>Your Flow wallet holds <span x-text="flowBalanceText"></span> FLOW. The Flow transaction needs a tiny amount of FLOW for the network.</p>
                                </div>
                            </li>
                        </ol>

                        <div class="pt-code">
                            <button type="button" class="pt-link" x-on:click="showCode = !showCode" x-bind:aria-expanded="showCode" x-text="showCode ? 'Hide the details' : (isFace ? 'What exactly will I approve?' : 'What exactly will my wallets approve?')"></button>
                            <div x-show="showCode" x-cloak>
                                <p class="pt-small"><b x-text="isFace ? 'A. Your Solana account:' : 'A. Solana wallet:'"></b> one plain transfer of the amount above to the portal service <span class="pt-mono" x-show="pay.relayer" x-text="pay.relayer"></span>. It pays the Solana network for creating your items; the rest is refunded.</p>
@if($rehearsal)
                                <p class="pt-small"><b>B. Flow wallet:</b> a sign-in to solana.flovatar.com with a proof of your account (FCL account-proof). It is not a transaction: no item, ĐUST or FLOW moves, nothing is locked, and it costs nothing. The portal checks the signature with Flow mainnet and reads which items the account holds.</p>
@else
                                <p class="pt-small"><b>B. Flow wallet:</b> one transaction that moves the selected items<span x-show="plan.dust"> and ĐUST</span> into the portal's locked Flow account<span x-show="config"> (<span class="pt-mono" x-text="config ? (v2 ? config.flow.lockAccountV2 : config.flow.lockAccount) : ''"></span>)</span>, with your Solana address. Nobody holds a key to that account, so nothing can come back out.</p>
                                <pre class="pt-pre" x-text="config ? (v2 ? config.flow.txCodeV2 : config.flow.txCode) : ''"></pre>
                                <p class="pt-small pt-break" x-show="config">SHA-256: <span class="pt-mono" x-text="config ? (v2 ? config.flow.txCodeV2Sha256 : config.flow.txCodeSha256) : ''"></span></p>
@endif
                            </div>
                        </div>
                    </div>
                </li>

                {{-- ---------------------------------------------------- 4 arrival --}}
                <li class="pt-step" data-step="4" x-bind:class="'is-' + stepState(4)">
                    <div class="pt-step__head pt-step__head--static">
                        <span class="pt-step__num"><span>4</span></span>
                        <span class="pt-step__text">
                            <span class="pt-step__title">Arrival</span>
                        </span>
                    </div>
                    <div class="pt-step__body" x-show="step === 4" x-cloak>

                        <div class="pt-arrive" x-bind:class="'is-' + jobState">
                            <div class="pt-arrive__head">
                                <b x-text="arrived ? (rehearsal ? 'Your copies are on Solana devnet!' : 'Welcome to Solana!') : jobStateLabel"></b>
                                <span x-show="progress.total" x-text="progress.done + ' of ' + progress.total + ' arrived'"></span>
                            </div>
                            <div class="pt-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" x-bind:aria-valuenow="progress.percent"><i x-bind:style="'width:' + (arrived ? 100 : Math.max(4, progress.percent)) + '%'"></i></div>
                            <p class="pt-small" x-show="jobNote" x-text="jobNote" role="status"></p>
                            <p class="pt-small" x-show="!jobNote && !arrived && !needsPayment && !notSent && !stuck">{{ $rehearsal ? 'The copies are being created on Solana devnet one by one. You can leave: they arrive anyway, and this page remembers the crossing.' : 'Your travellers are being created on Solana one by one. You can leave: they arrive anyway, and this page remembers the crossing.' }}</p>
                        </div>

                        <div class="pt-note pt-note--warn" x-show="needsPayment" x-cloak>
                            <b>One thing is missing: the Solana cost.</b>
                            <span>Your items are safe in the portal, but they are only created on Solana once the cost is paid. Unused SOL is refunded automatically.</span>
                            <span x-show="!sol.payer">Sign in to your Solana account or connect your Solana wallet to pay.</span>
                            <span x-show="pay.short" x-text="'Not enough SOL: you need ' + needText + ' SOL in your wallet (it holds ' + solBalanceText + ').'"></span>
                            <span class="pt-note__actions">
                                <button type="button" class="pt-btn" x-show="sol.payer" x-on:click="payToComplete()" x-bind:disabled="!canComplete">
                                    <span x-show="pay.status === 'wallet'">Approve in your Solana wallet…</span>
                                    <span x-show="pay.status === 'confirming'">Confirming your payment…</span>
                                    <span x-show="pay.status !== 'wallet' && pay.status !== 'confirming'" x-text="completePriceText ? 'Pay ' + completePriceText + ' SOL to complete' : 'Pay to complete'"></span>
                                </button>
                                <button type="button" class="pt-btn pt-btn--ghost" x-show="pay.short && isFace && canFaucet" x-on:click="getTestSol()" x-bind:disabled="add.busy" x-text="add.busy ? 'Sending test SOL…' : 'Get test SOL (free)'"></button>
                                <button type="button" class="pt-btn pt-btn--ghost" x-show="!sol.payer && face.on && face.passkey" x-on:click="faceSignIn()" x-bind:disabled="face.busy" x-text="face.signing ? 'Waiting for Face ID…' : 'Sign in with Face ID / passkey'"></button>
                                <template x-for="w in wallets" x-bind:key="'c' + w.id">
                                    <button type="button" class="pt-btn pt-btn--ghost" x-show="!sol.payer && w.installed" x-on:click="connectSolana(w.id)" x-text="'Connect ' + w.name"></button>
                                </template>
                                <button type="button" class="pt-btn pt-btn--ghost" x-show="mock && !sol.payer" x-on:click="useDemoSolana()">Use a demo Solana wallet</button>
                                <button type="button" class="pt-link" x-show="pay.short" x-on:click="checkSol()">Check again</button>
                            </span>
                            <span class="pt-error" x-show="pay.error" x-text="pay.error" role="alert"></span>
                            <span class="pt-error" x-show="add.error" x-text="add.error" role="alert"></span>
                            <span class="pt-error" x-show="face.error && !sol.payer" x-text="face.error" role="alert"></span>
                            <span class="pt-small pt-break" x-show="pay.short && isFace">Your account: <span class="pt-mono" x-text="sol.payer"></span></span>
                        </div>

                        <div class="pt-note" x-show="notSent" x-cloak>
@if($rehearsal)
                            <b x-text="jobState === 'funded' ? 'Paid, but not proved yet.' : 'This crossing was never started.'"></b>
                            <span x-show="jobState === 'funded'">The Solana cost is paid, but the items were not proved yet. If nothing is proved within <span x-text="expiryHours"></span> hours of the payment, it is refunded automatically.</span>
@else
                            <b x-text="jobState === 'funded' ? 'Paid, but not sent yet.' : 'This crossing was never started.'"></b>
                            <span x-show="jobState === 'funded'">The Solana cost is paid, but the travellers were not sent through the portal. If nothing is sent within <span x-text="expiryHours"></span> hours of the payment, it is refunded automatically.</span>
@endif
                            <span x-show="jobState !== 'funded'">Nothing was paid and nothing was sent. Start a new crossing.</span>
                        </div>

                        <div class="pt-note" x-show="jobState === 'expired'" x-cloak>
                            <b>This crossing expired.</b>
                            <span>It was paid, but {{ $rehearsal ? 'the items were not proved' : 'no travellers were sent' }} in time, so the payment went back to the paying wallet. Nothing left Flow. Start a new crossing whenever you like.</span>
                        </div>

                        <div class="pt-note pt-note--warn" x-show="jobState === 'needs_review'" x-cloak>
                            <b>We are checking this crossing by hand.</b>
                            <span>Something did not match, so the portal paused it. Your items are safe in the portal and your payment is kept. Send us the reference below if you want to follow up.</span>
                            <span x-show="job && job.review" x-text="job ? job.review : ''"></span>
                        </div>

                        <div class="pt-note pt-note--warn" x-show="jobState === 'failed'" x-cloak>
                            <b x-text="rehearsal ? 'These items were not copied.' : 'This transaction did not cross.'">This transaction did not cross.</b>
                            <span x-text="(job && job.error) ? job.error : (rehearsal ? 'The portal could not confirm these items on Flow mainnet.' : 'The portal could not accept this Flow transaction.')"></span>
                        </div>

                        <ul class="pt-list">
                            <template x-for="r in arrivals" x-bind:key="r.key">
                                <li class="pt-row" x-bind:class="['is-' + r.status, r.rider ? 'is-rider' : '']">
                                    <span class="pt-thumb" x-bind:class="'is-' + r.kind"><img x-show="r.image" x-bind:src="r.image" alt="" loading="lazy"></span>
                                    <span class="pt-row__text">
                                        <b x-text="r.name"></b>
                                        <span x-text="r.error ? r.error : r.sub"></span>
                                    </span>
                                    <span class="pt-row__state">
                                        <a class="pt-link" x-show="r.flowLink" x-cloak x-bind:href="r.flowLink" target="_blank" rel="noopener">Original on Flow</a>
                                        <a class="pt-link" x-show="r.link" x-bind:href="r.link" target="_blank" rel="noopener">View on Solana</a>
                                        <span class="pt-chip" x-bind:class="'is-' + r.status" x-text="statusText(r.status)"></span>
                                    </span>
                                </li>
                            </template>
                        </ul>

                        <div class="pt-done" x-show="arrived" x-cloak>
                            <p class="pt-done__money" x-show="costText">
                                <span>The trip cost <b x-text="costText + ' SOL'"></b>.</span>
                                <span x-show="refundText">We sent <b x-text="refundText + ' SOL'"></b> back to <span x-text="arrivedInFace ? 'your account' : 'the paying wallet'"></span><a class="pt-link" x-show="refundUrl && !mock" x-bind:href="refundUrl" target="_blank" rel="noopener"> (refund receipt)</a>.</span>
                            </p>
                            <div class="pt-done__where" x-show="arrivedInFace" data-arrived="face">
                                <h3>Where are my Flovatars?</h3>
                                <p class="pt-p">Safe in your Solana account <span class="pt-mono pt-break" x-text="destination"></span>.</p>
                                <ul class="pt-ticks">
                                    <li><b>See them now.</b> Press "View on Solana" next to each traveller above.</li>
                                    <li><b>Soon on flovatar.com.</b> Sign in there with the same email to see and use them.</li>
                                    <li><b>Prefer a wallet app?</b> You can move your account into Phantom whenever you like.
                                        <button type="button" class="pt-link" x-on:click="exportAccount()" x-bind:disabled="face.exporting" x-text="face.exporting ? 'Opening…' : 'Export my account'"></button></li>
                                </ul>
                                <p class="pt-small" x-show="face.note" x-text="face.note" role="status"></p>
                            </div>
                            <div class="pt-done__where" x-show="!arrivedInFace" data-arrived="wallet">
                                <h3>See them in Phantom</h3>
                                <ol class="pt-howto">
                                    <li>Open Phantom and go to <b>Settings</b>.</li>
                                    <li>Choose <b>Developer settings</b> and switch on <b>Testnet mode</b>.</li>
                                    <li>Pick <b>Solana Devnet</b>.</li>
                                    <li>Open the <b>Collectibles</b> tab: your Flovatars are there.</li>
                                </ol>
                                <p class="pt-small">They arrived at <span class="pt-mono pt-break" x-text="destination"></span>.</p>
                            </div>
                        </div>

                        <div class="pt-bar pt-bar--end">
                            <span class="pt-small pt-break">
                                <span x-show="crossing && crossing.txId && !mock && !rehearsal"><a class="pt-link" x-bind:href="crossing && crossing.txId ? flowTxUrl(crossing.txId) : '#'" target="_blank" rel="noopener">Flow transaction</a> · </span>
                                Reference <span class="pt-mono" x-text="crossing ? short(crossing.job || crossing.txId) : ''"></span>
                            </span>
                            <button type="button" class="pt-btn" x-bind:class="{'pt-btn--ghost': !arrived}" x-on:click="again()" x-text="arrived ? 'Start another crossing' : 'New crossing'"></button>
                        </div>
                    </div>
                </li>
            </ol>

            {{-- ============================================================ history --}}
            <section class="pt-history" id="crossings">
                <h2>Your crossings</h2>
                <p class="pt-small" x-show="!sol.payer && !flow.addr">Sign in or connect a wallet to see the crossings made with it.</p>
                <p class="pt-small" x-show="(sol.payer || flow.addr) && historyState === 'loading'" x-cloak>Looking…</p>
                <p class="pt-small" x-show="(sol.payer || flow.addr) && historyState === 'down'" x-cloak>The list cannot be loaded right now. <button type="button" class="pt-link" x-on:click="loadHistory()">Try again</button></p>
                <p class="pt-small" x-show="(sol.payer || flow.addr) && historyState === 'ok' && !history.length" x-cloak>No crossings yet with these accounts.</p>
                <ul class="pt-list pt-list--history" x-show="history.length" x-cloak>
                    <template x-for="h in history" x-bind:key="h.job">
                        <li class="pt-row">
                            <span class="pt-row__text">
                                <b x-text="h.count + (h.count === 1 ? ' item' : ' items')"></b>
                                <span x-text="historyDate(h)"></span>
                            </span>
                            <span class="pt-row__state">
                                <span class="pt-chip" x-bind:class="'is-' + h.state" x-text="historyLabel(h)"></span>
                                <button type="button" class="pt-btn pt-btn--s" x-bind:class="{'pt-btn--ghost': h.state !== 'awaiting_payment'}" x-on:click="openHistory(h)" x-bind:disabled="!canOpenHistory" x-text="historyAction(h)"></button>
                            </span>
                        </li>
                    </template>
                </ul>
            </section>
        </section>
    </main>

    <footer class="pt-foot">
@if($rehearsal)
        <span>Flovatar · portal rehearsal: reads Flow mainnet (signatures only, nothing moves) and creates copies on Solana <span x-text="cluster">devnet</span>.</span>
@else
        <span>Flovatar · the portal runs on Flow {{ $boot['network'] }} and Solana <span x-text="cluster">devnet</span>.</span>
@endif
@if(! $siteChrome)
        <a href="https://flovatar.com">flovatar.com</a>
@endif
    </footer>
</div>
@if($siteChrome)
{{-- the site's footer (its "Email or wallet sign-in" link opens the navigation's picker) --}}
<div class="pt-site pt-site--foot" x-data data-portal-site="footer">
@include('partials.v2.footer')
</div>
@endif
</body>
</html>
