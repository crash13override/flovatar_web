{{--
    Marketplace cart + sweep (Flow Wallet). Logic: resources/js/app/market-cart.js (Alpine store "cart") +
    market-cart-logic.mjs; transaction: resources/js/flow/marketplace-bulk-buy.tx.js. Client-side only (static shells
    carry this markup unchanged; the cart lives in localStorage per network). Dapper wallets get a note and keep Buy Now.
    Included by the marketplace, the Flovatar / Flobit item pages, the Flobit type pages and /upgrader.
--}}
<div class="mc" x-data="{ get c(){ return this.$store.cart } }" x-cloak data-cart="root" @keydown.escape.window="c.open && c.hide()">
    <button type="button" class="mc-pill" data-cart="pill" x-show="c.count() > 0 && !c.open" @click.prevent="c.show('cart')" aria-label="Open the cart">
        <svg class="mc-pill__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L20.5 8H7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/></svg>
        <strong class="mc-pill__n" x-text="c.count()"></strong>
        <span class="mc-pill__total" x-text="c.fmt(c.total()) + ' FLOW'"></span>
    </button>

    <div class="mc-panel" x-show="c.open" role="dialog" aria-modal="true" aria-label="Cart and sweep" data-cart="panel">
        <div class="mc-panel__bg" @click="c.hide()"></div>
        <div class="mc-panel__box">
            <button type="button" class="mc-close" @click.prevent="c.hide()" x-show="c.phase != 'buying'" aria-label="Close"><span aria-hidden="true">&times;</span></button>

            <div class="mc-tabs" role="tablist" x-show="!['buying', 'done'].includes(c.phase) && !(c.phase == 'error' && c.result)">
                <button type="button" role="tab" class="mc-tab" x-bind:class="{ 'is-on': c.tab == 'cart' }" @click="c.tab = 'cart'" data-cart="tab-cart">Cart <span x-show="c.count()" x-text="'(' + c.count() + ')'"></span></button>
                <button type="button" role="tab" class="mc-tab" x-bind:class="{ 'is-on': c.tab == 'sweep' }" @click="c.tab = 'sweep'" data-cart="tab-sweep">Sweep</button>
            </div>

            <p class="mc-note mc-note--warn" x-show="c.dapper" data-cart="dapper">Cart and sweep work with Flow Wallet. With Dapper, use Buy Now on each item.</p>

            {{-- ============================================================ cart --}}
            <section class="mc-sec" x-show="c.tab == 'cart' && !['buying', 'done'].includes(c.phase) && !(c.phase == 'error' && c.result)" data-cart="cart">
                <div class="mc-empty" x-show="!c.count()">
                    <p>Your cart is empty.</p>
                    <p class="mc-muted">Add Flobits and Flovatars with <strong>+ Cart</strong> on the marketplace, then buy them all with one signature.</p>
                </div>

                <ul class="mc-list" x-show="c.count()">
                    <template x-for="it in c.rows()" :key="it.kind + ':' + it.id">
                        <li class="mc-row" x-bind:class="['is-' + (it.status || 'idle'), it.kind, it.rarity]">
                            <a x-bind:href="c.url(it)" class="mc-row__img" x-bind:class="{ 'is-flobit': it.kind == 'flobit' }"><img x-bind:src="c.img(it)" alt="" loading="lazy" width="56" height="56"></a>
                            <div class="mc-row__txt">
                                <a x-bind:href="c.url(it)" class="mc-row__name" x-text="it.name || (it.kind == 'flovatar' ? 'Flovatar' : 'Flobit')"></a>
                                <span class="mc-row__meta" x-text="c.kindLabel(it) + ' · #' + it.id"></span>
                                <span class="mc-row__status" x-show="c.statusText(it)"><span x-text="c.statusText(it)"></span>
                                    <button type="button" class="v2-lnk mc-row__accept" data-cart="accept" x-show="it.status == 'pricier' && c.phase == 'review'" @click.prevent="c.acceptPrice(it)" x-text="'Buy at ' + c.fmt(it.now)"></button></span>
                            </div>
                            <div class="mc-row__price">
                                <s x-show="it.status == 'cheaper' || it.status == 'pricier'" x-text="c.fmt(it.price)"></s>
                                <strong x-text="c.fmt(it.now != null ? it.now : it.price)"></strong>
                                <span>FLOW</span>
                            </div>
                            <button type="button" class="mc-row__x" @click.prevent="c.remove(it)" x-bind:aria-label="'Remove ' + (it.name || 'item')"><span aria-hidden="true">&times;</span></button>
                        </li>
                    </template>
                </ul>

                <div class="mc-foot" x-show="c.count()">
                    {{-- before the check --}}
                    <div x-show="c.phase == 'idle'">
                        <p class="mc-sum"><span x-text="c.count() + (c.count() == 1 ? ' item' : ' items')"></span><strong x-text="c.fmt(c.total()) + ' FLOW'"></strong></p>
                        <button type="button" class="v2-btn mc-cta" data-cart="review" x-show="c.addr && !c.dapper" @click.prevent="c.review()">Review &amp; buy</button>
                        <button type="button" class="v2-btn mc-cta" x-show="!c.addr" @click.prevent="fcl.authenticate()">Connect wallet</button>
                        <p class="mc-muted mc-center"><button type="button" class="v2-lnk" @click.prevent="c.clear()">Empty the cart</button></p>
                    </div>
                    <p class="mc-wait" x-show="c.phase == 'checking'" data-cart="checking"><span class="mc-spin" aria-hidden="true"></span> Checking every listing on chain…</p>
                    {{-- after the check --}}
                    <div x-show="c.phase == 'review'" data-cart="review-box">
                        <p class="mc-note" x-show="c.checked.length > c.buyList().length">
                            <span x-text="(c.checked.length - c.buyList().length) + (c.checked.length - c.buyList().length == 1 ? ' item can\'t be bought now.' : ' items can\'t be bought now.')"></span>
                            <button type="button" class="v2-lnk" @click.prevent="c.dropUnavailable()">Remove from cart</button>
                        </p>
                        <p class="mc-sum"><span x-text="'Buy ' + c.buyList().length + (c.buyList().length == 1 ? ' item' : ' items')"></span><strong x-text="c.fmt(c.summary(c.buyList()).total) + ' FLOW'"></strong></p>
                        <p class="mc-muted" x-show="c.wallet && c.buyList().length" x-text="'Your wallet: ' + c.fmt(c.wallet ? c.wallet.available : 0) + ' FLOW available · ' + c.sigLine(c.buyList())"></p>
                        <p class="mc-note mc-note--warn" x-show="c.buyList().length && !c.canPay(c.buyList())" x-text="c.needLine(c.buyList())"></p>
                        <p class="mc-note mc-note--warn" x-show="!c.buyList().length" data-cart="nothing">Nothing in your cart can be bought right now.</p>
                        <button type="button" class="v2-btn mc-cta" data-cart="buy" x-show="c.buyList().length" x-bind:disabled="!c.canPay(c.buyList())" @click.prevent="c.buy(c.buyList())" x-text="'Buy ' + c.buyList().length + ' for ' + c.fmt(c.summary(c.buyList()).total) + ' FLOW'"></button>
                        <p class="mc-muted mc-small">Each price is checked again inside the transaction: anything sold or more expensive by then is skipped and you are not charged for it. Royalties and the marketplace fee are the same as buying one by one.</p>
                    </div>
                    <div x-show="c.phase == 'error' && !c.result">
                        <p class="mc-note mc-note--warn" x-text="c.error"></p>
                        <button type="button" class="v2-btn v2-btn--ghost mc-cta" @click.prevent="c.review()">Try again</button>
                    </div>
                </div>
            </section>

            {{-- ============================================================ sweep --}}
            <section class="mc-sec" x-show="c.tab == 'sweep' && !c.dapper && !['buying', 'done'].includes(c.phase) && !(c.phase == 'error' && c.result)" data-cart="sweep">
                <h2 class="mc-h">Sweep the floor</h2>
                <p class="mc-muted">Buy the cheapest listings that match, up to a price you choose. You see the total before you sign.</p>
                <form class="mc-form" @submit.prevent="c.findSweep()" @change="c.sweepChanged()">
                    <div class="mc-seg" role="radiogroup" aria-label="What">
                        <template x-for="k in c.sweepKinds()" :key="k.v">
                            <label class="mc-seg__opt" x-bind:class="{ 'is-on': c.sweep.kind == k.v }">
                                <input type="radio" name="mc-kind" x-bind:value="k.v" x-model="c.sweep.kind" @change="c.sweep.category = 'all'; c.sweep.templateid = 'all'"><span x-text="k.t"></span>
                            </label>
                        </template>
                    </div>
                    <label class="mc-field"><span>Rarity</span>
                        <select x-model="c.sweep.rarity" @change="c.sweep.templateid = 'all'">
                            <option value="all">Any rarity</option><option value="common">Common</option><option value="rare">Rare</option><option value="epic">Epic</option><option value="legendary">Legendary</option>
                        </select>
                    </label>
                    <label class="mc-field" x-show="c.sweep.kind == 'flobit'"><span>Slot</span>
                        <select x-model="c.sweep.category" @change="c.sweep.templateid = 'all'">
                            <option value="all">Any slot</option>
                            <template x-for="cat in c.sweepCategories()" :key="cat"><option x-bind:value="cat" x-text="cat" x-bind:selected="cat == c.sweep.category"></option></template>
                        </select>
                    </label>
                    <label class="mc-field" x-show="c.sweep.kind == 'flobit' && c.sweepDesigns().length"><span>Design</span>
                        <select x-model="c.sweep.templateid">
                            <option value="all">Any design</option>
                            <template x-for="t in c.sweepDesigns()" :key="t.flow_id"><option x-bind:value="t.flow_id" x-text="t.name" x-bind:selected="String(t.flow_id) == String(c.sweep.templateid)"></option></template>
                        </select>
                    </label>
                    <p class="mc-chip" x-show="c.sweepFixed()" data-cart="sweep-chip"><span x-text="c.sweepFixedText()"></span> <button type="button" class="v2-lnk" @click.prevent="c.clearFixed()">Clear</button></p>
                    <div class="mc-row2">
                        <label class="mc-field"><span>How many</span><input type="number" min="1" max="100" step="1" inputmode="numeric" x-model.number="c.sweep.count" data-cart="sweep-count"></label>
                        <label class="mc-field"><span>Max price each (FLOW)</span><input type="number" min="0" step="any" inputmode="decimal" placeholder="Any" x-model="c.sweep.maxPrice" data-cart="sweep-max"></label>
                    </div>
                    <button type="submit" class="v2-btn v2-btn--ghost mc-cta" data-cart="sweep-find" x-bind:disabled="c.sweepState == 'finding'" x-text="c.sweepState == 'finding' ? 'Finding…' : 'Find the cheapest'"></button>
                </form>

                <p class="mc-note mc-note--warn" x-show="c.sweepState == 'error'" x-text="c.sweepError"></p>
                <div class="mc-preview" x-show="c.sweepState == 'preview' && c.sweepFound" data-cart="sweep-preview">
                    <template x-if="c.sweepFound">
                        <div>
                            <p class="mc-sum"><span x-text="c.sweepFound.items.length + ' of ' + c.sweep.count + ' found'"></span><strong x-text="c.fmt(c.summary(c.sweepFound.items).total) + ' FLOW'"></strong></p>
                            <p class="mc-muted" x-show="c.sweepFound.items.length" x-text="c.fmt(c.summary(c.sweepFound.items).min) + '–' + c.fmt(c.summary(c.sweepFound.items).max) + ' FLOW each · ' + c.sigLine(c.sweepFound.items)"></p>
                            <p class="mc-note" x-show="c.sweepFound.short" x-text="'Only ' + c.sweepFound.items.length + ' listings match right now' + (c.sweep.maxPrice ? ' at ' + c.sweep.maxPrice + ' FLOW or less' : '') + '.'"></p>
                            <p class="mc-muted" x-show="c.wallet && c.sweepFound.items.length" x-text="'Your wallet: ' + c.fmt(c.wallet ? c.wallet.available : 0) + ' FLOW available'"></p>
                            <p class="mc-note mc-note--warn" x-show="c.sweepFound.items.length && c.addr && !c.canPay(c.sweepFound.items)" x-text="c.needLine(c.sweepFound.items)"></p>
                            <div class="mc-btns" x-show="c.sweepFound.items.length">
                                <button type="button" class="v2-btn mc-cta" data-cart="sweep-buy" x-show="c.addr" x-bind:disabled="!c.canPay(c.sweepFound.items)" @click.prevent="c.buySweep()" x-text="'Buy ' + c.sweepFound.items.length + ' for ' + c.fmt(c.summary(c.sweepFound.items).total) + ' FLOW'"></button>
                                <button type="button" class="v2-btn mc-cta" x-show="!c.addr" @click.prevent="fcl.authenticate()">Connect wallet</button>
                                <button type="button" class="v2-btn v2-btn--ghost mc-cta" @click.prevent="c.sweepToCart()">Add to cart</button>
                            </div>
                            <ul class="mc-grid">
                                <template x-for="it in c.sweepFound.items" :key="it.kind + ':' + it.id">
                                    <li class="mc-tile" x-bind:class="[it.kind, it.rarity]">
                                        <a x-bind:href="c.url(it)" target="_blank" rel="noopener"><span class="mc-tile__img" x-bind:class="{ 'is-flobit': it.kind == 'flobit' }"><img x-bind:src="c.img(it)" alt="" loading="lazy" width="80" height="80"></span>
                                        <span class="mc-tile__name" x-text="it.name"></span><strong class="mc-tile__price" x-text="c.fmt(it.price) + ' FLOW'"></strong></a>
                                    </li>
                                </template>
                            </ul>
                        </div>
                    </template>
                </div>
            </section>

            {{-- ============================================================ buying --}}
            <section class="mc-sec mc-busy" x-show="c.phase == 'buying'" data-cart="buying">
                <h2 class="mc-h">Buying…</h2>
                <p class="mc-big" x-text="c.progress.step == 'sign' ? (c.progress.n > 1 ? 'Approve transaction ' + c.progress.i + ' of ' + c.progress.n + ' in your wallet' : 'Approve the transaction in your wallet') : (c.progress.n > 1 ? 'Transaction ' + c.progress.i + ' of ' + c.progress.n + ' sent, waiting for the chain…' : 'Sent, waiting for the chain…')"></p>
                <div class="mc-bar" x-show="c.progress.n > 1"><span x-bind:style="'width:' + Math.round(100 * (c.progress.i - (c.progress.step == 'sign' ? 1 : 0.5)) / c.progress.n) + '%'"></span></div>
                <p class="mc-muted">Keep this page open until every transaction is done.</p>
            </section>

            {{-- ============================================================ result --}}
            <section class="mc-sec mc-done" x-show="c.result && (c.phase == 'done' || c.phase == 'error')" data-cart="done">
                <template x-if="c.result">
                    <div>
                        <h2 class="mc-h" x-text="c.result.bought.length ? 'You got them!' : 'Nothing bought'"></h2>
                        <p class="mc-big" x-show="c.result.bought.length" x-text="'You bought ' + c.result.bought.length + (c.result.bought.length == 1 ? ' item' : ' items') + ' for ' + c.fmt(c.result.spent) + ' FLOW.'"></p>
                        <div class="mc-note" x-show="c.result.skipped.length" data-cart="skipped">
                            <p x-text="c.result.skipped.length + (c.result.skipped.length == 1 ? ' item was' : ' items were') + ' sold or changed price while you were signing. You were not charged for ' + (c.result.skipped.length == 1 ? 'it' : 'them') + ':'"></p>
                            <ul class="mc-skips"><template x-for="it in c.result.skipped" :key="'s' + it.kind + ':' + it.id"><li x-text="(it.name || c.kindLabel(it)) + ' #' + it.id + ' · ' + c.fmt(it.now != null ? it.now : it.price) + ' FLOW'"></li></template></ul>
                        </div>
                        <p class="mc-note mc-note--warn" x-show="c.error" x-text="c.error"></p>
                        <p class="mc-muted mc-small" x-show="c.source == 'cart' && c.result.notSent && c.result.notSent.length" x-text="c.result.notSent.length + (c.result.notSent.length == 1 ? ' item is' : ' items are') + ' still in your cart.'"></p>
                        <p class="mc-txs" x-show="c.result.txIds.length">
                            <template x-for="(id, i) in c.result.txIds" :key="id"><a x-bind:href="c.explorer(id)" target="_blank" rel="noopener" class="v2-lnk" x-text="c.result.txIds.length > 1 ? 'Transaction ' + (i + 1) : 'See the transaction'"></a></template>
                        </p>
                        <div class="mc-btns">
                            <a class="v2-btn mc-cta" x-show="c.result.bought.length && c.addr" x-bind:href="'/collection/' + c.addr">My collection</a>
                            <button type="button" class="v2-btn v2-btn--ghost mc-cta" @click.prevent="c.hide()">Keep shopping</button>
                        </div>
                        <ul class="mc-grid" x-show="c.result.bought.length">
                            <template x-for="it in c.result.bought" :key="'b' + it.kind + ':' + it.id">
                                <li class="mc-tile" x-bind:class="[it.kind, it.rarity]">
                                    <a x-bind:href="it.kind == 'flovatar' ? '/flovatars/' + it.id + '?owner=' + c.addr : '/components/' + it.id + '/' + c.addr"><span class="mc-tile__img" x-bind:class="{ 'is-flobit': it.kind == 'flobit' }"><img x-bind:src="c.img(it)" alt="" width="80" height="80"></span>
                                    <span class="mc-tile__name" x-text="it.name"></span><strong class="mc-tile__price" x-text="c.fmt(it.paid) + ' FLOW'"></strong></a>
                                </li>
                            </template>
                        </ul>
                    </div>
                </template>
            </section>
        </div>
    </div>
</div>
