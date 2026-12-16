{{-- v2 homepage on the Solana host: the Asteroid Islands promo, right under the stage (Luca 16 Dec). Live numbers and up to
     three showcase islands with their residents (App\Support\SolanaIslandsHome, cached); chain down = the copy and the
     buttons only. Styles: resources/scss/v2/_home.scss (.hv-isl). Static-safe: the same for every visitor. --}}
@php
    $hiData = \App\Support\SolanaIslandsHome::data();
    $hiBuilder = \Illuminate\Support\Facades\Route::has('sol-islands.builder');
@endphp
<section class="hv-sec hv-isl" id="hv-islands" data-sol-islands-home>
    <div class="hv-wrap hv-isl__grid">
        <div class="hv-isl__copy">
            <header class="hv-sh">
                <span class="hv-sh__idx">&#9670;</span><p class="hv-sh__kicker">Now live on Solana</p>
                <h2 class="hv-sh__title">Asteroid <em>Islands</em></h2>
            </header>
            <p class="hv-isl__lede">Terraform an asteroid into your own floating island, move your Flovatars in as residents and watch it orbit with all the others in the belt.</p>
            <ul class="hv-isl__points">
                <li><b>Terraform yours.</b> A TerraKit turns into a one-of-a-kind island: you pick every layer.</li>
                <li><b>Move in.</b> Your Flovatars and NFTs live on it, on chain, for everyone to see.</li>
@if(\App\Support\CrossChain::fubListed())
                <li><b>Build on it.</b> FUB buildings stand on islands, and anyone can mint from them.</li>
@else
                <li><b>Show it off.</b> Every island orbits in the belt with all the others, for everyone to visit.</li>
@endif
            </ul>
@if($hiData['count'] > 0)
            <p class="hv-isl__stats" data-islands-stats><span><b>{{ number_format($hiData['count']) }}</b> {{ $hiData['count'] === 1 ? 'island' : 'islands' }} in the belt</span><span><b>{{ number_format($hiData['residents']) }}</b> {{ $hiData['residents'] === 1 ? 'resident' : 'residents' }}</span></p>
@endif
            <div class="hv-isl__ctas">
                <a class="hv-btn" href="/islands" data-islands-cta="belt">Explore the belt<svg class="hv-ico"><use href="#hv-i-arrow"/></svg></a>
@if($hiBuilder)
                <a class="hv-btn hv-btn--ghost" href="/builder/asteroid" data-islands-cta="terraform">Terraform yours</a>
@endif
            </div>
        </div>
        <div class="hv-isl__art" data-count="{{ count($hiData['showcase']) }}">
@forelse($hiData['showcase'] as $i => $isl)
            <a class="hv-isl__card hv-isl__card--{{ $i }} hv-isl__card--{{ $isl['rarity'] }}" href="{{ $isl['url'] }}" data-island="{{ $isl['serial'] }}">
                <img src="{{ $isl['img'] }}" alt="{{ $isl['name'] !== '' ? $isl['name'] : $isl['designation'] }}" width="300" height="400" loading="lazy" decoding="async">
                <span class="hv-isl__label"><b>{{ $isl['name'] !== '' ? $isl['name'] : 'Unnamed island' }}</b><small>{{ $isl['designation'] }} · {{ $isl['residents'] }} {{ $isl['residents'] === 1 ? 'resident' : 'residents' }}</small></span>
            </a>
@empty
            <a class="hv-isl__card hv-isl__card--0 hv-isl__card--empty" href="/islands"><img src="/images/island-rock.svg" alt="" width="300" height="300" loading="lazy"><span class="hv-isl__label"><b>The belt is waiting</b><small>Be the first to terraform</small></span></a>
@endforelse
        </div>
    </div>
</section>
