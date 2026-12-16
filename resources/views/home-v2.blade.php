{{-- Site v2 homepage (SITE_V2_MODE, App\Support\SiteV2): the stage (Flovatars of the Week, particle teleport + layer
     reassembly) and the sections below it. Design source: the approved mockup "Stage Transmitter".
     Static-safe: nothing user-specific; the picks are the same for every visitor (HomeController::v2Picks).
     Styles: resources/scss/v2/_home.scss (all under .site-v2 .hv). Script: resources/js/home-v2 (own bundle, this page only). --}}
@php
    $hvOn = [
        'passkey' => \App\Support\PasskeyLogin::enabled(),
        'solana' => \App\Support\SolanaPointers::enabled(),
        'rewind' => \App\Support\PackRewind::enabled(),
        'islands' => \App\Support\Islands::enabled(),
        'fub' => \App\Support\Fub::enabled(),
    ];
    // section numbers in page order, no gaps: the Portal section is there only with SOLANA_POINTERS
    $hvNum = $hvOn['solana'] ? ['portal' => '01', 'wall' => '02', 'series' => '03'] : ['wall' => '01', 'series' => '02'];
    $hvSubmit = (string) config('site_v2.fotw_submit_url');
    $hvFirst = $lineup ? $picks[$lineup[0]] : null;
    // Solana host (App\Support\Chain, SOLANA_HOME_V2): the page leads with the Portal (Flow -> Solana) instead of the builder
    $hvSolana = \App\Support\Chain::isSolana();
    $hvPortal = $hvSolana && config('portal.enabled');
    try {
        $hvScript = (string) mix('js/home-v2.js');
    } catch (\Throwable $e) {
        $hvScript = '/js/home-v2.js'; // manifest without the entry (deploy in progress): never take the page down
    }
@endphp
<x-guest-layout>
    <div class="hv" id="hv">
        @include('partials.v2.home-icons')
        @include('partials.v2.home-hero')
@if(\App\Support\SolanaIslandsHome::enabled())
        @include('partials.v2.home-islands')
@endif
@if($hvPortal)
        @include('partials.v2.home-portal')
@endif
@if($hvSolana && \App\Support\SolanaData::enabled())
        @include('partials.v2.home-solana')
@endif
        @if($hvOn['solana'])
            @include('partials.v2.home-portal-story')
        @endif
        @include('partials.v2.home-wall')
        @include('partials.v2.home-series')
        @include('partials.v2.home-outro')
        <script type="application/json" id="hv-data">@json(['items' => $picks, 'rail' => $lineup])</script>
    </div>
    <script src="{{ $hvScript }}" defer></script>
</x-guest-layout>
