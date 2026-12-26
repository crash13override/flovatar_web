{{--
    Site v2 footer (App\Support\SiteV2): one footer for every page. Replaces the v1 footer + the "powered by" band.
    No app-store / MoonPay / retired tools; ĐUST with Đ.
    "Works with" + "Powered by": the Flow group, then the Solana group (Solana, Phantom, Privy, MetaMask); on the Solana host
    (App\Support\Chain) the Solana group comes first (+ Solflare, Backpack, the email/wallet sign-in and a link to the Flow
    site). On the Flow host the Solana group shows only with SOLANA_POINTERS.
--}}
@php
    $footFlow = [
        ['Flow Wallet', 'https://wallet.flow.com'], ['Dapper', 'https://www.meetdapper.com'],
        ['Emerald City', 'https://www.ecdao.org'], ['.find', 'https://find.xyz'],
    ];
    $footSol = [
        ['Solana', 'https://solana.com'], ['Phantom', 'https://phantom.com'],
        ['Privy', 'https://www.privy.io'], ['MetaMask', 'https://metamask.io'],
    ];
    $footOnSolana = \App\Support\Chain::isSolana();
    if ($footOnSolana) {
        $footSol = array_merge($footSol, [['Solflare', 'https://solflare.com'], ['Backpack', 'https://backpack.app']]);
    }
    $footShowSol = $footOnSolana || \App\Support\SolanaPointers::enabled();
    $footWorks = ! $footShowSol ? $footFlow : ($footOnSolana ? array_merge($footSol, $footFlow) : array_merge($footFlow, $footSol));
    $footPowered = [['Flow', 'https://flow.com']];
    if ($footShowSol) {
        $footPowered = $footOnSolana ? [['Solana', 'https://solana.com'], ['Flow', 'https://flow.com']] : [['Flow', 'https://flow.com'], ['Solana', 'https://solana.com']];
    }
@endphp
<footer id="footer" class="v2-foot">
    <div class="container">
        <div class="v2-foot__cols">
            <div class="v2-foot__brand">
                <a class="v2-foot__logo" href="/" aria-label="Flovatar home"><img src="/images/flovatar-logo.svg" alt="Flovatar" width="150" height="48"></a>
                <p class="v2-foot__powered">Powered by @foreach($footPowered as $i => [$label, $href]){!! $i ? ' · ' : '' !!}<a href="{{ $href }}" target="_blank" rel="noopener">{{ $label }}</a>@endforeach</p>
            </div>
            <div>
                <h3>Explore</h3>
                <ul>
                    <li><a href="{{ route('builder') }}">Builder</a></li>
@if(\App\Support\Chain::isSolana() && \App\Support\CrossChain::marketHere())
                    <li><a href="/market">Marketplace</a></li>
@else
                    <li><a href="{{ route('marketplace') }}">Marketplace</a></li>
@endif
                    <li><a href="{{ route('showroom') }}">Showroom</a></li>
                    <li><a href="{{ route('dust') }}">ĐUST</a></li>
@if(! \App\Support\Chain::isSolana() || \App\Chain\Solana\SolSite::upgraderPageEnabled())
                    <li><a href="/upgrader" data-nav="footer-upgrader">Flobit Upgrader</a></li>
@endif
@if(! \App\Support\Chain::isSolana())
                    <li><a href="/flobits/combos" data-nav="footer-combos">Flobit Combos</a></li>
@endif
@if(\App\Support\SolanaData::enabled())
                    <li><a href="/rankings" data-sol-nav="footer-rankings">Rankings</a></li>
@endif
@if(\App\Support\Islands::enabled() && ! \App\Support\Chain::isSolana())
                    <li><a href="/islands" data-islands="footer">Islands</a></li>
@endif
@if(\App\Support\Chain::isSolana() && \App\Support\CrossChain::islandsHere())
                    <li><a href="/islands" data-sol-nav="footer-islands">Islands</a></li>
@endif
@if(\App\Support\Chain::isSolana() && \App\Support\CrossChain::fubListed())
                    <li><a href="/fub" data-sol-nav="footer-fub">FUB</a></li>
@endif
                    <li><a href="{{ route('story') }}">Story</a></li>
                </ul>
            </div>
            <div>
                <h3>Info</h3>
                <ul>
@if($footOnSolana)
                    <li><a href="{{ url('/get-started') }}">Get started</a></li>
@endif
                    <li><a href="{{ route('explore') }}">Explore</a></li>
                    <li><a href="https://blog.flovatar.com" target="_blank" rel="noopener">Blog</a></li>
                    <li><a href="https://wiki.flovatar.com" target="_blank" rel="noopener">Wiki</a></li>
                    <li><a href="https://fudnews.com" target="_blank" rel="noopener">FUD News</a></li>
                    <li><a href="mailto:info@flovatar.com">Contact us</a></li>
                    <li><a href="/TermsAndConditions.pdf">Terms</a></li>
                    <li><a href="{{ route('privacy') }}">Privacy</a></li>
                </ul>
            </div>
            <div>
                <h3>Follow</h3>
                <ul>
                    <li><a href="https://x.com/flovatar" target="_blank" rel="noopener">X <small>@flovatar</small></a></li>
                    <li><a href="https://www.instagram.com/flovatar_nft/" target="_blank" rel="noopener">Instagram <small>@flovatar_nft</small></a></li>
                    <li><a href="https://www.youtube.com/@flovatar_live" target="_blank" rel="noopener">YouTube <small>@flovatar_live</small></a></li>
                    <li><a href="{{ config('flovatar.discordUrl') }}" target="_blank" rel="noopener">Discord</a></li>
                </ul>
            </div>
            <div>
                <h3>Works with</h3>
                <ul>
@foreach($footWorks as [$label, $href])
                    <li><a href="{{ $href }}" target="_blank" rel="noopener">{{ $label }}</a></li>
@endforeach
@if($footOnSolana)
                    <li><a href="#" data-sol-wallet="footer-email" x-on:click.prevent="window.FlovatarWallet && window.FlovatarWallet.connect().catch(() => null)">Email or wallet sign-in</a></li>
                    <li><a href="{{ \App\Support\Chain::flowUrl() }}" rel="noopener">Flovatar on Flow</a></li>
@endif
                </ul>
            </div>
        </div>
        <div class="v2-foot__base">
            <span>&copy; {{ date('Y') }} Flovatar · A FlovaLabs creation</span>
            <span>Your creativity powers the Megaverse. Again.</span>
        </div>
    </div>
</footer>
