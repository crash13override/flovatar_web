<x-guest-layout>
    <x-slot name="title">Flobit Combos | Flovatar</x-slot>
    <x-slot name="description">Some of the new Flobits react to each other when a Flovatar wears them together. See every combo live, without and with it.</x-slot>
    {{--
        Flobit combos (FlobitCombosController, App\Support\FlobitCombos, resources/js/app/combos.js). Static shell on the
        headless site. The previews are composed in the browser, in the site order, from the SVGs in window.flobitCombos
        (each SVG once), and drawn when they scroll into view so the one-shot animations play.
    --}}
    <script>
        window.flobitCombos = @json($payload);
    </script>

    <div class="cmb-page" x-data="flobitCombos(window.flobitCombos)" data-combos="page">
        <section class="hero-explore cmb-hero">
            <div class="container">
                <h1><span class="text-blue">Flobit Combos</span></h1>
                <p class="cmb-lede">Some of the new Flobits react to each other when a Flovatar wears them together. Here is every combo, live: the same Flovatar without and with it.</p>
            </div>
        </section>

        <div class="container cmb-wrap">
@forelse($combos as $c)
            <article class="cmb-card{{ $c['stack'] ? ' cmb-card--stack' : '' }}" id="{{ $c['key'] }}" data-combo="{{ $c['key'] }}">
                <div class="cmb-card__info">
                    <header class="cmb-card__head">
                        <h2>{{ $c['stack'] ? 'All three together' : $c['title'] }}</h2>
                        <button type="button" class="v2-lnk cmb-replay" data-combo-replay="{{ $c['key'] }}" @click.prevent="replay('{{ $c['key'] }}')">Replay</button>
                    </header>
                    <ul class="cmb-pieces" aria-label="Pieces">
@foreach($c['pieces'] as $k)
@php($p = $pieces[$k])
                        <li class="cmb-piece cmb-piece--{{ $p['rarity'] }}" data-combo-piece="{{ $p['id'] }}">
                            <a href="/flobits/{{ $p['id'] }}" title="{{ $p['name'] }}">
                                <span class="cmb-piece__img{{ $p['category'] !== 'background' ? ' is-layer' : '' }}"><img src="/api/image/template/{{ $p['id'] }}" alt="{{ $p['name'] }}" width="120" height="120" @if($p['category'] !== 'background') data-combo-thumb="{{ $p['id'] }}" @endif></span>
                                <strong class="cmb-piece__name">{{ $p['name'] }}</strong>
                                <span class="cmb-piece__meta"><span>{{ $p['slot'] }}</span><span class="cmb-piece__rarity">{{ ucfirst($p['rarity']) }}</span></span>
                            </a>
                            <span class="cmb-piece__get">Airdrop · <a href="/marketplace#templatecat=flobits&templateid={{ $p['id'] }}">Marketplace</a></span>
                        </li>
@if(! $loop->last)
                        <li class="cmb-plus" aria-hidden="true">+</li>
@endif
@endforeach
                    </ul>
                    <p class="cmb-effect">{{ $c['effect'] }}</p>
@if($c['note'])
                    <p class="cmb-note" data-combo-note="{{ $c['key'] }}">{{ $c['note'] }}</p>
@endif
                </div>
                <div class="cmb-previews">
@unless($c['stack'])
                    <figure class="cmb-preview">
                        <div class="cmb-stage" data-combo-stage="{{ $c['key'] }}:without" role="img" aria-label="{{ $pieces[$c['reacts']]['name'] }} alone"></div>
                        <figcaption><span class="cmb-tag">Without</span> {{ $pieces[$c['reacts']]['name'] }} alone</figcaption>
                    </figure>
@endunless
                    <figure class="cmb-preview cmb-preview--with">
                        <div class="cmb-stage" data-combo-stage="{{ $c['key'] }}:with" role="img" aria-label="{{ $c['title'] }}"></div>
                        <figcaption><span class="cmb-tag cmb-tag--on">{{ $c['stack'] ? 'All on' : 'With' }}</span> {{ $c['stack'] ? 'Both combos at once' : 'Combo on' }}</figcaption>
                    </figure>
                </div>
            </article>
@empty
            <p class="cmb-empty">No combos to show right now.</p>
@endforelse

            <section class="cmb-get" data-combos="where">
                <h2>Where to get the pieces</h2>
                <p>Every piece above came with the anniversary airdrop: if one of your Flovatars got one, claim it from that Flovatar's Inbox in your collection. More change hands on the <a href="/marketplace">Marketplace</a>.</p>
                <p>Looking for the other new Flobits? They are in the <a href="/upgrader">Flobit Upgrader</a>.</p>
                <p class="cmb-sample">Previews drawn on Flovatar #{{ $payload['sample']['id'] }}.</p>
            </section>
        </div>
    </div>
</x-guest-layout>
