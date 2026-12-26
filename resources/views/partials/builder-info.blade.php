{{--
    "How this builder works" (Luca 25 Dec 2026): a few plain facts per builder, read from the Flow mainnet contracts
    (0x921ea449dffec68a) — Flovatar.createFlovatar, Flobot.createFlobot, FlovatarDustCollectible.createDustCollectible,
    FlovatarComponent/FlovatarComponentTemplate caps. Same look as the /upgrader "How the draw works" box. Opens by itself
    on the first visit (resources/js/app/builder-info.js), then from the "?" button (partials/builder-info-button).
    Flow hosts only: the Solana host's builders run on their own programs with other rules.
    $kind: flovatar | flobot | likee | asteroid (an empty Likee series page 301s to /builder/dust: DustSeriesBuilderController). Likee: $series (DustSeries|null) for the first paint;
    the live numbers come from the page's window.templates / window.series.
--}}
@unless(\App\Support\Chain::isSolana())
@php
    $s = ($kind === 'likee' && isset($series)) ? $series : null;
    $cap = $s ? number_format((int) data_get($s, 'max_mintable')) : '50,000';
    $pct = $s ? rtrim(rtrim(number_format(((float) data_get($s, 'price_increase')) * 100, 2), '0'), '.') : '5';
@endphp
<div class="modal-wrapper jshidden bld-info-modal" x-data="builderInfo('{{ $kind }}')" x-show="open" x-cloak
     @builder-info-open.window="show()" @keydown.escape.window="open && close()" @click="backdrop($event)"
     data-builder-info="{{ $kind }}" role="dialog" aria-modal="true" aria-labelledby="bld-info-title-{{ $kind }}">
    <div class="modal-content">
        <div class="modal-inner">
            <div class="msg-box bld-info" x-ref="box" tabindex="-1">
                <button type="button" class="close" x-ref="close" @click.prevent.stop="close()" aria-label="Close"></button>
                <h2 class="bld-info__title" id="bld-info-title-{{ $kind }}">How this builder works</h2>
                <ul class="bld-info__list">
@switch($kind)
@case('flovatar')
                    <li><strong>1 Spark per Flovatar</strong>, burned when you mint. All 9,999 Sparks already exist, so get one on the Marketplace.</li>
                    <li><strong>Common traits are free.</strong> Each Rare, Epic or Legendary trait needs one Booster of that rarity, burned too. No FLOW or ĐUST price.</li>
                    <li><strong>One of a kind:</strong> each mix of body, hair, facial hair, eyes, nose, mouth and clothing can be minted only once. Traits have no use limit.</li>
                    <li><strong>Body traits are for good:</strong> body, hair, facial hair, eyes, nose, mouth and clothing can't change after minting.</li>
                    <li><strong>Hat, eyeglasses, accessory and background can change:</strong> they're Flobits from your wallet. Add, swap or remove them any time; a removed one goes back to your wallet.</li>
                    <li><strong>Name it once</strong>, later, for 100 ĐUST (names are unique).</li>
@break
@case('flobot')
                    <li><strong>1 Flobot Kit per Flobot</strong>, burned when you mint. No FLOW or ĐUST price.</li>
                    <li><strong>The Kit sets the rarity:</strong> a Standard Kit allows common traits only, an Epic Kit traits up to Epic, a Legendary Kit any trait. 5 Standard Kits count as 1 Epic, 5 Epic Kits as 1 Legendary.</li>
                    <li><strong>One of a kind:</strong> each mix of body, head, arms, legs and face can be minted only once. Traits have no use limit.</li>
                    <li><strong>The parts are for good:</strong> body, head, arms, legs and face can't change after minting. A background Flobit can be added, swapped or removed later on the Flobot's page; a removed one goes back to your wallet.</li>
@break
@case('likee')
                    <li><strong>Paid in ĐUST, which is burned:</strong> the price is the sum of your 5 traits' current prices. No Flovatar, Spark or Kit needed.</li>
                    <li data-builder-info-fact="price"><span x-show="!likee || likee.pct > 0"><strong>Prices climb with use:</strong> each time a trait is used, its price goes up <span x-text="likee ? fmt(likee.pct) : '{{ $pct }}'">{{ $pct }}</span>% and never comes back down.</span><span x-show="likee && likee.pct <= 0" x-cloak><strong>Fixed prices:</strong> trait prices don't change with use.</span> Starting prices: <span x-text="likee && likee.rarities.length ? rarityLine(likee.rarities, 'base') : 'common 50, rare 250, epic 1,250, legendary 6,250'">common 50, rare 250, epic 1,250, legendary 6,250</span> ĐUST.</li>
                    <li data-builder-info-fact="caps"><strong>Every trait is limited:</strong> <span x-text="likee && likee.rarities.length ? rarityLine(likee.rarities, 'max') : 'common 1,000, rare 250, epic 50, legendary 10'">common 1,000, rare 250, epic 50, legendary 10</span> uses. A sold-out trait can't be picked.</li>
                    <li><strong>One of a kind:</strong> each mix of legs, body, arms, head and face can be minted only once (Check Availability tells you).</li>
                    <li data-builder-info-fact="limit"><strong>The traits are the real limit</strong>, not the <span x-text="likee ? fmt(likee.cap) : '{{ $cap }}'">{{ $cap }}</span> series cap<span x-show="likee" x-cloak>: <strong x-text="likee ? fmt(likee.minted) : ''"></strong> made so far, room for at most <strong x-text="likee ? fmt(likee.left) : ''"></strong> more<span x-show="likee && likee.layer"> (the <span x-text="likee ? likee.layer : ''"></span> traits run out first)</span></span>.</li>
                    <li><strong>Traits are for good</strong> after minting. You can name it once, later, for 100 ĐUST (names are unique).</li>
@if(\App\Support\PsycheBackground::enabled())
                    <li data-builder-info-fact="background"><strong>Backgrounds can change:</strong> later, on your Psyche Likee's page, you can add, swap or remove a Flovatar background Flobit. It stays with the Likee, also when you sell or gift it.</li>
@endif
@break
@case('asteroid')
                    <li><strong>Preview only:</strong> this page doesn't mint anything. There is no Asteroid contract on Flow.</li>
                    <li>Mix the parts, zoom in and save the picture with the camera button.</li>
                    <li>Signed in, you can place your own Flovatars, Flobots and Psyche Likees on the island for the picture. Nothing is moved, burned or changed.</li>
@break
@endswitch
                </ul>
                <div class="btn-hold">
                    <button type="button" class="btn btn-sm btn-green" @click.prevent.stop="close()"><span class="inner">Got it</span></button>
                </div>
            </div>
        </div>
    </div>
</div>
@endunless
