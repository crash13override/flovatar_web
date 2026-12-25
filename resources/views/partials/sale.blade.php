<div class="col">
@if(\App\Support\SiteV2::active())
    {{-- marketplace cart (partials/v2/market-cart): FLOW listings of Flobits / Flovatars, never your own, not with Dapper --}}
    <button type="button" class="mc-add" data-cart="add" x-show="$store.cart.canAdd(sale) || $store.cart.has(sale)" x-cloak
            x-bind:class="{ 'is-in': $store.cart.has(sale) }" x-bind:aria-pressed="$store.cart.has(sale)"
            @click.prevent.stop="$store.cart.toggle(sale, cartExtra(sale))" x-text="$store.cart.has(sale) ? '✓ In cart' : '+ Cart'"></button>
@endif
    <a x-bind:href="getUrl(sale)" class="card" x-bind:class="getRarityColor(sale)">
        <div class="img-hold" x-bind:class="isFlobit(sale) ? 'builder-component-thumb' : ''">
            <img x-bind:src="getSvgUrl(sale)" />
            <div x-html="getFlovatarRarityImages(sale)"  class="rarity-score-boosters"></div>
        </div>
        <div class="wrap">
            <dl>
                <dt x-text="hasMint(sale) ? 'Mint:' : 'Total Minted:'"></dt>
                <dd x-text="getMint(sale)"></dd>
                <dt>RARITY LEVEL</dt>
                <dd x-text="getRarityText(sale)"></dd>
                <dt x-text="isFlovatar(sale) ? 'RARITY SCORE' : 'CATEGORY'"></dt>
                <dd x-text="isFlovatar(sale) ? getRarityScoreNumber(sale) : getCategory(sale)"></dd>
                <dt>Sale Price</dt>
                <dd x-text="formatPrice(sale.price)+' FLOW'"></dd>
            </dl>
        </div>
    </a>
</div>
