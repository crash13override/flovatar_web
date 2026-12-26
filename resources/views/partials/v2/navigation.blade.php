{{--
    Site v2 navigation (App\Support\SiteV2). Same skeleton, ids and Alpine/JS hooks as partials/navigation.blade.php
    (#main-nav, .nav-opener, .nav, .sub-menu, .user-menu, data-islands, data-quests, data-admin-entry); only the entries
    change: Builder · Marketplace · Showroom · ĐUST · Islands · Story + Sign up / Connect wallet. Solana host: its own
    entries in partials/v2/navigation-solana.
    Every v1 destination stays reachable from a drop-down or the footer.
--}}
<nav id="main-nav" class="v2-nav">
    <div class="container">
        <div class="logo">
            <a href="/" aria-label="Flovatar home"><img src="/images/flovatar-logo.svg" alt="Flovatar"></a>
        </div>
        <div class="nav-wrap">
            <button class="nav-opener" aria-label="Menu"><i class="icon-menu"></i></button>
            <ul class="nav">
@if(! \App\Support\Chain::isSolana())
                <li x-show="!loggedIn() && !userCheckLoading" class="jshidden show-mobile v2-nav-auth">
@if(\App\Support\SolanaPointers::enabled())
                    <a href="{{ \App\Support\SolanaPointers::signupUrl() }}" class="btn btn-sm" data-signup="solana" title="Sign up on the Solana side: email + Face ID, no wallet needed."><span class="inner">Sign up</span></a>
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm btn-gray"><span class="inner">Connect wallet</span></button>
@elseif(\App\Support\PasskeyLogin::enabled())
                    <button @click.prevent.stop="$dispatch('open-signin', { step: 'passkey' })" class="btn btn-sm" data-signup="passkey"><span class="inner">Sign up</span></button>
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm btn-gray"><span class="inner">Connect wallet</span></button>
@else
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm"><span class="inner">Connect wallet</span></button>
@endif
                </li>
@endif
@if(\App\Support\Chain::isSolana())
                @include('partials.v2.navigation-solana')
@else
                <li class="{{request()->routeIs('builder', 'builder.*', 'flobot.builder', 'upgrader') ? 'active ' : ''}}" id="nav-builder">
                    <a href="{{ route('builder') }}">Builder</a>
                    <div class="sub-menu menu-drop" id="sub-nav-builder">
                        <ul class="sub-nav">
                            <li><a href="{{ route('builder') }}">Flovatars</a></li>
                            <li><a href="{{ route('builder.flobot') }}">Flobots</a></li>
                            <li><a href="{{ route('builder.dust') }}">Psyche Likee</a></li>
                            <li><a href="/upgrader" data-nav="upgrader">Flobit Upgrader</a></li>
@if(\App\Support\Chain::isSolana())
                            <li><a href="{{ route('builder.asteroid') }}">Asteroid</a></li>
@endif
@if(\App\Support\Chain::isSolana() && \App\Support\CrossChain::fubListed())
                            <li><a href="/builder/fub" data-sol-nav="builder-fub">FUB</a></li>
@endif
                        </ul>
                    </div>
                </li>
@if(\App\Support\Chain::isSolana() && \App\Support\CrossChain::marketHere())
                <li class="{{ request()->is('market', 'market/*') ? 'active ' : '' }}"><a href="/market" data-sol-nav="market">Marketplace</a></li>
@else
                <li class="{{request()->routeIs('marketplace') ? 'active ' : ''}}"><a href="{{ route('marketplace') }}">Marketplace</a></li>
@endif
                <li class="{{request()->routeIs('showroom', 'showroom.*') ? 'active ' : ''}}" id="nav-showroom">
                    <a href="{{ route('showroom') }}">Showroom</a>
                    <div class="sub-menu menu-drop" id="sub-nav-showroom">
                        <ul class="sub-nav">
                            <li><a href="{{ route('showroom') }}">Flovatars</a></li>
                            <li><a href="{{ route('showroom.flobot') }}">Flobots</a></li>
                            @if(config('flovatar.dustEnabled'))
                            <li><a href="{{ route('showroom.dustcollectible') }}">Psyche Likee</a></li>
                            @endif
                        </ul>
                    </div>
                </li>
                <li class="{{request()->routeIs('dust') ? 'active ' : ''}}" id="nav-dust">
                    <a href="{{ route('dust') }}">ĐUST</a>
                </li>
@if(\App\Support\Islands::enabled() && ! \App\Support\Chain::isSolana())
                <li class="{{ request()->routeIs('islands.*') ? 'active ' : '' }}" id="nav-islands" data-islands="nav">
                    <a href="/islands">Islands</a>
                    <div class="sub-menu menu-drop" id="sub-nav-islands">
                        <ul class="sub-nav">
                            <li><a href="/islands">Asteroid belt</a></li>
                            <li><a href="/islands#mine">My islands</a></li>
                            <li><a href="/islands/build">Redeem TerraKits</a></li>
                        </ul>
                    </div>
                </li>
@endif
@if(\App\Support\Chain::isSolana() && (\App\Support\CrossChain::islandsHere() || \App\Support\CrossChain::fubListed()))
                <li class="{{ request()->is('islands', 'islands/*', 'builder/asteroid', 'fub', 'fub/*') ? 'active ' : '' }}" id="nav-sol-worlds" data-sol-nav="worlds">
                    <a href="{{ \App\Support\CrossChain::islandsHere() ? '/islands' : '/fub' }}">{{ \App\Support\CrossChain::islandsHere() ? 'Islands' : 'FUB' }}</a>
                    <div class="sub-menu menu-drop" id="sub-nav-sol-worlds">
                        <ul class="sub-nav">
@if(\App\Support\CrossChain::islandsHere())
                            <li><a href="/islands">Asteroid belt</a></li>
                            <li><a href="/builder/asteroid">Terraform</a></li>
@endif
@if(\App\Support\CrossChain::fubListed())
                            <li><a href="/fub">Universe Builder (FUB)</a></li>
                            <li><a href="/fub/studio">FUB studio</a></li>
@endif
                        </ul>
                    </div>
                </li>
@endif
@if(\App\Support\PortalPage::enabled())
                <li class="{{ request()->routeIs('portal.page') ? 'active ' : '' }}" id="nav-portal" data-portal-page="nav"><a href="{{ route('portal.page') }}">The Portal</a></li>
@endif
                {{-- "More" like the Solana host (Luca 16 Dec): Story · Flobit Upgrader (Luca 24 Dec: 2nd) · Flobit Combos · Explore · Brand Styleguide · DAO (Flow DAO = Toucans) --}}
                <li class="{{request()->routeIs('story', 'explore', 'getstarted') ? 'active ' : ''}}" id="nav-explore" data-nav="more">
                    <a role="button" tabindex="0" aria-haspopup="true" class="v2-nav-more">More</a>
                    <div class="sub-menu menu-drop" id="sub-nav-explore">
                        <ul class="sub-nav">
                            <li><a href="{{ route('story') }}">Story</a></li>
                            <li><a href="/upgrader" data-nav="more-upgrader">Flobit Upgrader</a></li>
                            <li><a href="/flobits/combos" data-nav="more-combos">Flobit Combos</a></li>
                            <li><a href="{{ route('explore') }}">Explore</a></li>
@if(config('flovatar.chatEnabled'))
                            <li><a href="/chat" data-nav="chat">FlovaChat</a></li>
@endif
                            <li><a href="{{ config('solana_nav.brand_url') }}" target="_blank" rel="noopener">Brand Styleguide</a></li>
                            <li><a href="https://toucans.ecdao.org/p/FlovatarDAO/" target="_blank" rel="noopener">DAO</a></li>
                        </ul>
                    </div>
                </li>
@endif

@if(! \App\Support\Chain::isSolana())
                <li x-show="!loggedIn() && !userCheckLoading" class="jshidden hide-mobile v2-nav-auth">
@if(\App\Support\SolanaPointers::enabled())
                    <a href="{{ \App\Support\SolanaPointers::signupUrl() }}" class="btn btn-sm" data-signup="solana" title="Sign up on the Solana side: email + Face ID, no wallet needed."><span class="inner">Sign up</span></a>
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm btn-gray"><span class="inner">Connect wallet</span></button>
@elseif(\App\Support\PasskeyLogin::enabled())
                    <button @click.prevent.stop="$dispatch('open-signin', { step: 'passkey' })" class="btn btn-sm" data-signup="passkey"><span class="inner">Sign up</span></button>
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm btn-gray"><span class="inner">Connect wallet</span></button>
@else
                    <button @click.prevent.stop="fcl.authenticate()" class="btn btn-sm"><span class="inner">Connect wallet</span></button>
@endif
                </li>
@endif
            </ul>
@if(\App\Support\SolanaPointers::showPill())
            @include('partials.v2.chain-pill')
@endif
@if(\App\Support\Chain::isSolana())
            {{-- Solana host: Solana wallets + email sign-in instead of FCL; account menu like the Flow one below (avatar, after the pill) --}}
            @include('partials.v2.sol-wallet')
@endif
@if(! \App\Support\Chain::isSolana())
            <div class="user-menu" x-show="loggedIn() || userCheckLoading">
                <button class="menu-opener" aria-label="Account"><i class="icon-user"></i></button>
                <div class="menu-drop">
                    <dl class="user-info">
                        <dt x-show="showProfileName && name()">Name</dt>
                        <dd x-show="showProfileName && name()" ><a x-bind:href="'https://find.xyz/'+name()" target="_blank" x-text="name()"></a></dd>
                        <dt>Wallet ID</dt>
                        <dd @click.prevent.stop="copyAddress()" x-text="address()"></dd>
@if(\App\Support\PasskeyLogin::enabled())
                        <dt>Signed in with</dt>
                        <dd class="auth-type" x-text="(user && user.authType == 'passkey') ? 'Passkey' : (isDapperWallet() ? 'Dapper' : 'Flow Wallet')"></dd>
@endif
                        <dt x-show="!isDapperWallet()">Balance</dt>
                        <dd x-text="balance()+' FLOW'" x-show="!isDapperWallet()"></dd>
                        <dt x-show="dustEnabled">&nbsp;</dt>
                        <dd x-show="dustEnabled" x-text="dustBalanceFormatted()+' ĐUST'"></dd>
                        <dt x-show="isDapperWallet()">Dapper</dt>
                        <dd x-show="isDapperWallet()"><a href="https://accounts.meetdapper.com/home" target="_blank">Open Profile</a></dd>
                    </dl>
                    <ul class="sub-nav">
                        <li class="{{request()->routeIs('collection') ? 'active ' : ''}}"><a x-bind:href="name() ? '/collection/'+name() : '/collection/'+address()">My Collection</a></li>
                        <li class="{{request()->routeIs('transactions') ? 'active ' : ''}}"><a x-bind:href="'/transactions/'+address()">My Transactions</a></li>
@if(\App\Support\PasskeyLogin::enabled())
                        <li x-show="user && user.authType == 'passkey'"><a href="#" @click.prevent.stop="$dispatch('open-passkey-account')">Passkey account &amp; devices</a></li>
@endif
                        @if(config('flovatar.isTest'))
                            <li><a href="https://testnet-faucet.onflow.org/fund-account" target="_blank" data-modal >Top up wallet</a></li>
                        @endif
@if(\App\Support\Stealth::adminEntry())
                        <li data-admin-entry x-show="!(user && user.authType == 'passkey')"><a href="/admin">Admin panel</a></li>
@endif
                        <li><a href="#" @click.prevent="logoutAccount()" class="link-logout">Logout <i class="icon-arrow-circle"></i></a></li>
                    </ul>
                </div>

            </div>
@endif
        </div>
    </div>
</nav>
