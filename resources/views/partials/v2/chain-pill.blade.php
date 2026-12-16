{{--
    Chain pill of the v2 navigation (App\Support\Chain, docs/SOLANA-SITE.md § Chain pill): which side this site is on, at a
    glance, next to the wallet button; stays in the top bar on phones (outside the burger panel). The icon is the Portal's
    porthole, animated in CSS only (resources/scss/v2/_chain-porthole.scss): decorative, aria-hidden. The menu keeps its
    title and offers the other side (never the same subpage: it may not exist there, Chain::otherHomeUrl: the Solana
    site's /portal from Flow, the Flow home from Solana)
    and the Portal (marked as the current page on the Portal itself). A <details> element: works without JS;
    Alpine only closes it on outside click / Esc (Esc hands the focus back to the pill). Static-safe (same markup for
    every visitor of a URL).
--}}
@php($pillChain = \App\Support\Chain::current())
@php($pillOther = $pillChain === \App\Support\Chain::SOLANA ? \App\Support\Chain::FLOW : \App\Support\Chain::SOLANA)
<details class="v2-chain v2-chain--{{ $pillChain }}" data-chain="{{ $pillChain }}" x-data @click.outside="$el.removeAttribute('open')" @keydown.escape="if ($el.open) { $el.removeAttribute('open'); $el.querySelector('summary').focus() }">
    <summary class="v2-chain__pill" aria-label="You are on Flovatar {{ \App\Support\Chain::label($pillChain) }}. Go to the {{ \App\Support\Chain::label($pillOther) }} side or visit the Portal"><span class="v2-chain__porthole" aria-hidden="true"><span class="v2-chain__field"><span class="v2-chain__ring"></span><span class="v2-chain__ring v2-chain__ring--2"></span><span class="v2-chain__ring v2-chain__ring--3"></span></span><span class="v2-chain__core"></span></span><span class="v2-chain__name">{{ \App\Support\Chain::label($pillChain) }}</span></summary>
    <div class="v2-chain__menu">
        <p class="v2-chain__now">You are on Flovatar <b>{{ \App\Support\Chain::label($pillChain) }}</b></p>
        <a class="v2-chain__item" href="{{ \App\Support\Chain::otherHomeUrl() }}" data-chain-switch="{{ $pillOther }}"><span class="v2-chain__glyph v2-chain__glyph--{{ $pillOther }}" aria-hidden="true">{{ $pillOther === \App\Support\Chain::SOLANA ? '◆' : '●' }}</span>Go to the {{ \App\Support\Chain::label($pillOther) }} side</a>
        <a class="v2-chain__item" href="{{ \App\Support\PortalPage::url() }}" data-chain-portal{!! \App\Support\Chain::isSolana() && request()->routeIs('portal', 'portal.home') ? ' aria-current="page"' : '' !!}><span class="v2-chain__glyph v2-chain__glyph--portal" aria-hidden="true"></span>Visit the Portal</a>
    </div>
</details>
