{{-- v2 homepage on the Flow host, section 01 while SOLANA_POINTERS is on (App\Support\SolanaPointers): the Portal. Replaces the old
     "What's live now" list (Luca, 7 Dec 2026: "All the things we list there are irrelevant or cancelled anyway on the
     flow side"). Copy from the approved Portal page copy (campaign web/PORTAL-PAGE-COPY.md): no dates, no prices.
     The porthole is the chain pill's CSS porthole (v2/_chain-porthole.scss) drawn large: no script, no canvas.
     Off (prod until the reveal): no section at all, the next sections are numbered from 01.
     The lede names the FUB only from PORTAL_PAGE_REVEAL_FUB_AT on (campaign beat S12), like the /portal page
     (App\Support\PortalPage::revealed; the home is a static shell on prod: the hourly shell build picks the reveal up). --}}
<section class="hv-sec hv-pstory" id="hv-pstory" data-portal="section">
    <div class="hv-wrap hv-pstory__grid">
        <div class="hv-pstory__art" aria-hidden="true">
            <span class="hv-pstory__ph v2-chain__porthole"><span class="v2-chain__field"><span class="v2-chain__ring"></span><span class="v2-chain__ring v2-chain__ring--2"></span><span class="v2-chain__ring v2-chain__ring--3"></span></span><span class="v2-chain__core"></span></span>
        </div>
        <div class="hv-pstory__copy">
            <header class="hv-sh">
                <span class="hv-sh__idx">{{ $hvNum['portal'] }}</span><p class="hv-sh__kicker">Contact restored</p>
                <h2 class="hv-sh__title">The <em>Portal</em></h2>
            </header>
            <p class="hv-pstory__lede">The terraforming expedition got lost, slipped through a wormhole and found a new home on the other side. Your Flovatars, Flobits and TerraKits can follow. The Asteroid Islands {{ \App\Support\PortalPage::revealed('fub') ? 'and the FUB are' : 'are' }} built there.</p>
            <ul class="hv-pstory__points">
                <li><b>One way, one to one.</b> Same number, same traits.</li>
                <li><b>Flobits included.</b> The Flobits your Flovatar wears travel inside it.</li>
                <li><b>Land your way.</b> A Face ID account made with your email, or your own Solana wallet.</li>
            </ul>
            <div class="hv-pstory__ctas">
                <a class="hv-btn" href="{{ \App\Support\SolanaPointers::portalHref() }}" data-portal="visit">Visit the Portal</a>
                <a class="hv-btn hv-btn--ghost" href="{{ \App\Support\SolanaPointers::url('/') }}" data-portal="test-run">Try the test run</a>
            </div>
        </div>
    </div>
</section>
