<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="h-full">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    {{-- No CSRF token here: pages are edge-cached. JS fetches one from /csrf-token (resources/js/bootstrap.js). --}}

    <title>{{ $title ?? config('app.name', 'Flovatar') }}</title>

    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5f3faf">
    <meta name="msapplication-TileColor" content="#5f3faf">
    <meta name="theme-color" content="#5f3faf">

    <meta name="description" content="{{ $description ?? 'Flovatar is a next generation NFT creativity platform where people can become creator and make their characters with any combination they like.' }}" />
@if(\App\Support\Chain::noindex())
    {{-- Solana host while it is reserved (SOLANA_SITE_NOINDEX, App\Support\Chain) --}}
    <meta name="robots" content="noindex, nofollow">
@endif
    @if(\App\Support\Headless::building())
    @if((\App\Support\Headless::context()['page'] ?? null) !== '404')
    <link rel="canonical" href="{{ \App\Support\Headless::canonicalUrl() }}" />
    @endif
    @else
@if(\App\Support\Chain::isSolana())
    {{-- Solana host: the item's own host, else the same path on the Flow site until launch (App\Support\CrossChain) --}}
    <link rel="canonical" href="{{ \App\Support\CrossChain::canonical() }}" />
@else
    <link rel="canonical" href="https://flovatar.com/" />
@endif
    @endif
@if(($xchainAlt = \App\Support\CrossChain::alternateUrl()) !== null)
    {{-- the same item on the other chain's site (public Solana site + Solana item pages only) --}}
    <link rel="alternate" href="{{ $xchainAlt }}" data-chain-alternate="{{ \App\Support\Chain::isSolana() ? 'flow' : 'solana' }}" />
@endif
    <meta property="og:locale" content="en_US" />
    <meta property="og:type" content="website" />
    @php($ogItem = trim($__env->yieldPushContent('og')))
    @if($ogItem !== '')
    {{-- item page: per-item title/url/image (static render on R2, see App\Support\ItemImages) --}}
    {!! $ogItem !!}
    @else
    <meta property="og:title" content="Flovatar" />
    <meta property="og:description" content="Flovatar is a next generation NFT creativity platform where people can become creator and make their characters with any combination they like." />
    <meta property="og:url" content="{{ \App\Support\Headless::building() ? \App\Support\Headless::canonicalUrl() : (\App\Support\Chain::isSolana() ? url()->current() : 'https://flovatar.com/') }}" />
    <meta property="og:site_name" content="Flovatar" />
    <meta property="article:modified_time" content="2023-03-08T02:29:49+00:00" />
    <meta property="og:image" content="https://flovatar.com/images/share.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://flovatar.com/images/share.png" />
    @endif
    <meta name="twitter:site" content="@flovatar" />

    <!-- Styles -->
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">{{ $head ?? '' }}
@if(\App\Support\SiteV2::active())
    {{-- Site v2 (SITE_V2_MODE): refreshed look, every rule scoped under body.site-v2 (resources/scss/v2.scss) --}}
    <link rel="stylesheet" href="{{ \App\Support\SiteV2::cssUrl() }}">
@endif


    <!--fonts-->
    <link rel="stylesheet" href="https://use.typekit.net/dov2gwc.css">
    <link rel="preconnect" href="https://fonts.gstatic.com"><link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&family=Staatliches&display=swap" rel="stylesheet">

    <!-- Scripts -->
    <script>
        var svgOpen = '{!! config('flovatar.svgOpen') !!}';
        var svgOpenFlobot = '{!! config('flovatar.svgOpenFlobot') !!}';
        var svgOpenAsteroid = '{!! config('flovatar.svgOpenAsteroid') !!}';
        var svgClose = '{!! config('flovatar.svgClose') !!}';
        var packPrice = {{ config('flovatar.price') }};
        var packPrice2 = {{ config('flovatar.price2') }};
        var vipCookieVal = '{{ \App\Support\PublicCache::isStateless(request()) ? '' : session('vipcookie', '') }}';
        var dustEnabled = {{ config('flovatar.dustEnabled') ? 'true' : 'false' }};
    </script>
    @if(\App\Support\Headless::building())
    {{-- static page on R2 (headless:build): runtime config for resources/js/headless.js --}}
    <script>window.HEADLESS = @json(\App\Support\Headless::bootstrap());</script>
    @endif
@if(\App\Support\DustSwap::enabled())
    {{-- ĐUST ⇄ FLOW swap config (testnet): "pay with FLOW" for FUB tank refills (resources/js/app/fub-v1.js) --}}
    <script>window.DUST_SWAP = @json(\App\Support\DustSwap::bootstrap());</script>
@endif
@if(\App\Support\PasskeyLogin::enabled())
    {{-- testnet passkey sign-in: static-safe runtime config for resources/js/passkey.js --}}
    <script>window.PASSKEY_LOGIN = @json(\App\Support\PasskeyLogin::bootstrap());</script>
@endif
@if(\App\Support\Islands::enabled())
    {{-- Asteroid Islands (ISLANDS_MODE): static-safe runtime config for resources/js/app/islands.js --}}
    <script>window.ISLANDS = @json(\App\Support\Islands::bootstrap());</script>
@endif
@if(\App\Support\Fub::enabled())
    {{-- FUB v1 (FUB_MODE): static-safe runtime config for resources/js/app/fub-v1.js --}}
    <script>window.FUB = @json(\App\Support\Fub::bootstrap());</script>
@endif
@if(\App\Support\PackRewind::enabled())
    {{-- Pack Rewind (PACK_REWIND_MODE, testnet only): runtime config for resources/js/app/pack-rewind.js --}}
    <script>window.PACK_REWIND = @json(\App\Support\PackRewind::bootstrap());</script>
@endif
@if(\App\Support\Takeover::overlayEnabled())
    {{-- Takeover layer (TAKEOVER_MODE): standalone script, shadow DOM, never touches wallets (App\Support\Takeover) --}}
    <script>window.TAKEOVER = @json(\App\Support\Takeover::bootstrap());</script>
    <script src="/fx/k.js?id={{ \App\Support\Stealth::assetVersion('k.js') }}" defer></script>
@endif
@php($fxBundles = \App\Support\Stealth::bundles())
@if($fxBundles)
    <script>window.__FX = @json($fxBundles);</script>
@foreach($fxBundles as $fxCode)
    <link rel="stylesheet" href="/fx/{{ $fxCode }}.css?id={{ \App\Support\Stealth::assetVersion($fxCode.'.css') }}">
@endforeach
@endif
@if(\App\Support\Chain::isSolana())
    {{-- Solana host: wallet + sign-in (window.FlovatarWallet, docs/SOLANA-SITE.md §Wallet); before app.js (Alpine component) --}}
    <script>window.SOL_WALLET = @json(\App\Support\SolanaLogin::bootstrap());</script>
    <script src="{{ \App\Support\SolanaLogin::scriptUrl() }}" defer></script>
@endif
    {{-- page scripts that must run before app.js starts Alpine (e.g. the Solana FUB pages register their components) --}}
    @stack('head-scripts')
    <script src="{{ mix('js/app.js') }}" defer></script>
@if(\App\Support\Stealth::adminEntry())
    {{-- account-menu "Admin panel" entry (signature login → /admin); stealth/admin requests only --}}
    <script src="/fx/a.js?id={{ \App\Support\Stealth::assetVersion('a.js') }}" defer></script>
@endif
</head>
<body class="{{request()->routeIs('home', 'builder', 'builder-psyche', 'flobot.builder', 'builder.flobot', 'pack', 'pack.buy', 'pack.login', 'fub', 'fub.test', 'islands.index', 'sol-islands.index', 'fub.studio.draft', 'fub.show') ? 'header-transparent' : ''}} {{request()->routeIs('fub.test') ? 'blueprint' : ''}}{{ \App\Support\SiteV2::bodyClass() }}">
@include('partials.env-banner')
<div id="wrapper"
     x-bind:class="currentSkinClass()"
     x-data="appData"
     x-init="initApp($dispatch); jsLoaded = true;"
     @user-check-finish.window="userCheckLoading = false;"
     @user-loaded.window="loadLoggedUser($event.detail.user)"
     @profile-loaded.window="profile = $event.detail.profile; userCheckLoading = false;"
     @logged-out.window="user = null; profile = null; currentWallet = null;"
     @loading-start.window="loading = true; waitingSeal = false;"
     @waiting-seal.window="loading = false; waitingSeal = true;"
     @loading-completed.window="loading = false; waitingSeal = false; sealCompleted = true; setTimeout(()=>sealCompleted=false,3000);"
     @subscribed-email.window="showSubscription = false"
     @pack-sealing.window="sealingPack = true"
     @pack-purchased.window="packPurchased = true"
     @user-not-initialized.window="showInitPopup = true;"
     @metadata-not-initialized.window="showInitMetadataPopup = true;"
     @transaction-error.window="handleTransactionErrorMessage($event.detail.message)"
     @address-found.window="handleAddressFound($event.detail.profile)"
     @login-failed.window="showLoginResult = true"
     @reserve-failed.window="showReserveResult = true"
     @executing-transaction.window="txId = $event.detail.txId"
     @user-blacklisted.window="showBlacklistModal = true"
>
    <div class="w1">
@if(\App\Support\SolanaPointers::builderNotice())
    @include('partials.solana-builder-notice')
@endif

@if(\App\Support\SiteV2::active())
    @include('partials/v2/navigation')
@else
    @include('partials/navigation')
@endif
@if(\App\Support\CrossChain::welcome())
    @include('partials.v2.chain-welcome')
@endif

    <!-- Page Content -->
        <main>
@if(\App\Support\SiteV2::active())
            {!! \App\Support\SiteV2::polish($slot) !!}
@else
            {{ $slot }}
@endif
        </main>
    </div>

@if(\App\Support\SiteV2::active())
    {{-- v2: the Transtator loader (a toast, never blocks the page) replaces this overlay and the .loader-widget below --}}
    @include('partials/v2/tx-loader')
@else
    <div x-show="loading" class="fixed z-10 inset-0 flex items-center justify-center bg-black-100 bg-opacity-95 transition-opacity" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="loading relative flex justify-between items-center mb-50">
            <span class="left-wall bg-yellow-100 mb-20 w-12 rounded-5"></span>
            <span class="ball bg-pink-100 w-24 h-24 mb-13 rounded-full"></span>
            <span class="right-wall bg-yellow-100 mt-20 w-12 rounded-5"></span>
        </div>
    </div>
@endif

    @if(!request()->routeIs('builder', 'builder-psyche'))
@if(\App\Support\SiteV2::active())
        @include('partials/v2/footer')
@else
        @include('partials/footer')
@endif
    @endif

    @include('partials/modals')
@if(\App\Support\PasskeyLogin::enabled())
        @include('partials/passkey-auth')
@endif


@if(! \App\Support\SiteV2::active())
    <!-- transaction loader -->
    <div class="loader-widget" x-bind:class="getToasterClass()">
        <span class="txt" x-text="waitingSeal ? 'Sealing Transaction' : 'Loading'"></span>
        <img class="spinner" src="/images/loader-white.svg" alt="">
    </div>
    <!-- end of transaction loader -->
@endif
</div>



@if(\App\Support\FlowCrosslinks::enabled() && ! \App\Support\Chain::isSolana())
@include('partials.flow-crosslinks')
@endif
@stack('modals')

</body>
</html>
