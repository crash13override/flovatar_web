{{--
    Main entries of the v2 navigation on the Solana host (Luca, 8 Dec 2026):
    Builder · Marketplace · Islands (Asteroid belt, FUB) · Showroom · ĐUST (one page) · More (Story, Flobit Upgrader
    (SOLANA_UPGRADER), Explore, Brand styleguide, DAO = the Squads multisig). Included by partials/v2/navigation; the Flow
    host keeps its own entries.
--}}
                <li class="{{request()->routeIs('builder', 'builder.*', 'flobot.builder', 'sol-islands.builder') || request()->is('builder/fub') ? 'active ' : ''}}" id="nav-builder">
                    <a href="{{ route('builder') }}">Builder</a>
                    <div class="sub-menu menu-drop" id="sub-nav-builder">
                        <ul class="sub-nav">
                            <li><a href="{{ route('builder') }}">Flovatars</a></li>
                            <li><a href="{{ route('builder.flobot') }}">Flobots</a></li>
                            <li><a href="{{ route('builder.dust') }}">Psyche Likee</a></li>
                            <li><a href="/builder/asteroid">Asteroid</a></li>
@if(\App\Support\CrossChain::fubListed())
                            <li><a href="/builder/fub" data-sol-nav="builder-fub">FUB</a></li>
@endif
                        </ul>
                    </div>
                </li>
@if(\App\Support\CrossChain::marketHere())
                <li class="{{ request()->is('market', 'market/*') ? 'active ' : '' }}"><a href="/market" data-sol-nav="market">Marketplace</a></li>
@else
                <li class="{{request()->routeIs('marketplace') ? 'active ' : ''}}"><a href="{{ route('marketplace') }}">Marketplace</a></li>
@endif
@if(\App\Support\CrossChain::islandsHere() || \App\Support\CrossChain::fubListed())
                <li class="{{ request()->is('islands', 'islands/*', 'fub', 'fub/*') ? 'active ' : '' }}" id="nav-sol-worlds" data-sol-nav="worlds">
                    <a href="{{ \App\Support\CrossChain::islandsHere() ? '/islands' : '/fub' }}">Islands</a>
                    <div class="sub-menu menu-drop" id="sub-nav-sol-worlds">
                        <ul class="sub-nav">
@if(\App\Support\CrossChain::islandsHere())
                            <li><a href="/islands">Asteroid Belt</a></li>
@endif
@if(\App\Support\CrossChain::fubListed())
                            <li><a href="/fub">FUB</a></li>
@endif
                        </ul>
                    </div>
                </li>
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
                <li class="{{request()->routeIs('dust') ? 'active ' : ''}}" id="nav-dust"><a href="{{ route('dust') }}">ĐUST</a></li>
                <li class="{{request()->routeIs('story', 'explore') || request()->is('upgrader') ? 'active ' : ''}}" id="nav-more" data-sol-nav="more">
                    <a role="button" tabindex="0" aria-haspopup="true" class="v2-nav-more">More</a>
                    <div class="sub-menu menu-drop" id="sub-nav-more">
                        <ul class="sub-nav">
                            <li><a href="{{ route('story') }}">Story</a></li>
@if(\App\Chain\Solana\SolSite::upgraderPageEnabled())
                            {{-- 2nd like the Flow host's More (Luca 26 Dec: the Upgrader on Solana too) --}}
                            <li><a href="/upgrader" data-sol-nav="more-upgrader">Flobit Upgrader</a></li>
@endif
                            <li><a href="{{ route('explore') }}">Explore</a></li>
                            <li><a href="{{ config('solana_nav.brand_url') }}" target="_blank" rel="noopener">Brand Styleguide</a></li>
                            <li><a href="{{ config('solana_nav.dao_url') }}" target="_blank" rel="noopener" data-sol-nav="dao">DAO</a></li>
                        </ul>
                    </div>
                </li>
