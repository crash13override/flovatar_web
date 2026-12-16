{{-- Solana collection page (App\Http\Controllers\Solana\CollectionController): the Islands tab with the Flow islands-tab
     markup, fed by the page component (solIslands, /sol/api/collection), and the F.U.N.s tab (FUB items minted on Solana). --}}
                <div x-show="activeTab == 'islands'" data-islands="collection" data-sol-collection="islands">
                    <div class="flovatar-card-list isl-collection">
                        <template x-for="i in solIslands" :key="i.id">
                            <div class="col">
                                <a :href="i.url" class="card isl-card" :class="'isl-r-' + i.rarity">
                                    <span class="isl-card-img"><img loading="lazy" :src="i.image" :alt="i.name"></span>
                                    <span class="isl-card-body">
                                        <span class="isl-designation" x-text="i.designation"></span>
                                        <span class="isl-card-name" x-text="i.name"></span>
                                        <span class="isl-card-meta"><span class="isl-chip" :class="'isl-r-' + i.rarity" x-text="i.rarity"></span><span x-text="i.residents + '/' + i.capacity + ' residents'"></span></span>
                                    </span>
                                </a>
                            </div>
                        </template>
                    </div>
                    <div x-show="solLoaded && !solIslands.length">
                        <span class="no-results-msg">No Asteroid Islands here. <a href="/builder/asteroid" class="underline">Redeem a TerraKit</a>.</span>
                    </div>
                </div>

@if(\App\Support\CrossChain::fubListed())
                <div x-show="activeTab == 'funs'" data-sol-collection="funs">
                    <div class="flovatar-card-list">
                        <template x-for="f in solFuns" :key="f.asset">
                            <div class="col">
                                <a :href="f.url" class="card">
                                    <div class="img-hold">
                                        <div>
                                            <img loading="lazy" :src="f.image || '/images/custom-FUB.png'" x-on:error="$el.src = '/images/custom-FUB.png'" :alt="f.name">
                                        </div>
                                    </div>
                                    <div class="wrap">
                                        <dl>
                                            <dt>FUB</dt>
                                            <dd x-text="f.fubName"></dd>
                                            <dt>Mint</dt>
                                            <dd x-text="'#' + f.serial"></dd>
                                        </dl>
                                    </div>
                                </a>
                            </div>
                        </template>
                    </div>
                    <div x-show="solLoaded && !solFuns.length">
                        <span class="no-results-msg">No F.U.N.s here yet. <a href="/fub" class="underline">Go find a FUB!</a></span>
                    </div>
                </div>
@endif
