<x-guest-layout>
    @php($headlessShell = \App\Support\Headless::shell())
    @if($headlessShell)
        {{-- static shell (headless): wallet comes from the URL at runtime (resources/js/headless.js) --}}
        <div class="container" x-data x-show="window.HEADLESS_ROUTE.blocked" x-cloak>@include('partials.incident-notice')</div>
    @elseif(\App\Support\Blocklist::isBlocked($address ?? null))
        <div class="container">@include('partials.incident-notice')</div>
    @endif
@php($xcLock = ! $headlessShell && \App\Support\PortalLocks::isLock($address ?? null))
    <script>
        @if(isset($templates))
            window.templates = @json($templates);
        @endif
        @if(isset($templatesDust))
            window.templatesDust = @json($templatesDust);
        @endif
    </script>


    <div
        @if($headlessShell)
        x-data="collectionData(window.HEADLESS_ROUTE.address, window.HEADLESS_ROUTE.name, window.templates, {{ config('flovatar.dustEnabled') ? 'true' : 'false' }}, {{ config('flovatar.dustPerDayScore') }})"
        x-init="initCollection($dispatch, window.HEADLESS_ROUTE.address, window.HEADLESS_ROUTE.name, {{ config('flovatar.dustEnabled') ? 'true' : 'false' }})"
        @else
        x-data="collectionData('{{$address}}', '{{$addressName}}', window.templates, {{ config('flovatar.dustEnabled') ? 'true' : 'false' }}, {{ config('flovatar.dustPerDayScore') }})"
        x-init="initCollection($dispatch, '{{$address}}', '{{$addressName}}', {{ config('flovatar.dustEnabled') }})"
        @endif
        @server-auth.window="serverAuthenticated = !!$event.detail.authenticated"
        @collections-loaded.window="loadCollections($event.detail.collections)"
        @collections-pack-loaded.window="loadCollectionsPack($event.detail.collections)"
        @collections-flovatar-loaded.window="loadCollectionsFlovatar($event.detail.collections)"
        @collections-flovatar-sale-loaded.window="loadCollectionsFlovatarSale($event.detail.collections)"
        @collections-flobot-loaded.window="loadCollectionsFlobot($event.detail.collections)"
        @collections-flobot-sale-loaded.window="loadCollectionsFlobotSale($event.detail.collections)"
        @collections-component-loaded.window="loadCollectionsComponent($event.detail.collections)"
        @collections-component-sale-loaded.window="loadCollectionsComponentSale($event.detail.collections)"
        @collections-claimables-loaded.window="loadClaimables($event.detail.claimables)"
        @collections-collectible-loaded.window="loadCollectionsCollectible($event.detail.collections)"
        @pack-opening-started.window="startPackOpening()"
        @pack-opened.window="handlePackOpening()"
        @inbox-claimed.window="handleInboxClaimed()"
        @inbox-flobit-claiming.window="showPackAnimation = true;"
        @inbox-dust-claimed.window="handleInboxClaimed()"
        @inbox-flobit-claimed.window="handleInboxClaimed()"
        @inbox-flobit-progress.window="claimProgress($event.detail)"
        @inbox-flobit-failed.window="claimFailed($event.detail)"
        @collections-flovatar-failed.window="collectionFlovatarFailed = true; loadFlovatarFromIds();"
        @collections-flovatar-ids-loaded.window="loadCollectionsFlovatarIds($event.detail.collections)"
        @flovatar-loaded.window="loadSingleFlovatar($event.detail)"
        @flobits-upgraded.window="flobitUpgraded()"
        @sportack-loaded.window="loadSportpacks($event.detail.packs)"
    >
        <!-- My collection Page -->
        <div class="my-collection{{ $xcLock ? ' xc-lock-collection' : '' }}">
            <div class="container">

@if($xcLock)
                @include('partials.crossed-collection', ['lock' => strtolower($address)])
@endif
                @if(config('flovatar.dustEnabled') && !$xcLock)
                <div class="info-box-hold">
                    <div class="info-box">
                        <div class="left-infos">
                            <div class="daily-dust">
                                <strong class="title">Daily ÐUST</strong>
                                <strong class="count" x-text="'Ð '+dailyDustFormatted()"></strong>
                            </div>
                            <div class="earned-dust">
                                <strong class="title">Earned ÐUST</strong>
                                <strong class="count" x-text="'Ð '+totalDustFormatted()"></strong>
                            </div>
                        </div>

                        <div class="current-balance">
                            <div class="left">
                                <button x-show="isCollectionOwner() && !isDapperWallet()" @click.prevent.stop="claimAllDustWithIds()" class="btn pink-alt"><span class="inner"><span class="short-label">CLAIM</span><span class="long-label">CLAIM ÐUST</span><span class="icon-claim"></span></span></button>
                            </div>
                            <div class="content-r">
                                <strong class="title">Current balance</strong>
                                <strong class="count" x-text="'Ð '+formatPrice(dustBalance())"></strong>
@if(\App\Support\CollectionCards::isSolana())
                                <template x-for="t in solDustExtra" x-bind:key="t.mint"><small class="sol-coll-extra" data-sol-collection="dust-extra" x-text="t.text + ' ' + t.label"></small></template>
@endif
                            </div>
                        </div>
                    </div>

                    <div class="airdrop-panel">
                        <div class="item-box">
                            <div class="item"><img src="/images/airdrop.svg" alt="image description"></div>
                            <span class="count" x-text="airdropFlobits()" x-show="airdropFlobits() > 0"></span>
                        </div>

                        <div class="btn-wrap">

                            <button x-show="isCollectionOwner()" @click.prevent.stop="showAirdropModal = true; refreshFlowWallet()" class="btn pink-alt" x-bind:disabled="airdropFlobits() <= 0"><span class="inner" x-text="airdropFlobits() > 0 ? 'Claim all' : 'No airdrops'"><span class="long-label">Claim all Airdrops</span><span class="short-label">Claim</span></span></button>
@if(\App\Support\CollectionCards::isSolana())
                            <p class="sol-coll-note" data-sol-collection="airdrop-note">Inbox airdrops are not on Solana yet.</p>
@endif
                        </div>
                    </div>
                </div>

@if(\App\Support\CollectionCards::isSolana())
                <p class="sol-coll-status" data-sol-collection="claim-status" x-show="solClaimText()" x-cloak role="status"><span x-text="solClaimText()"></span> <a x-show="solClaim.sig" x-bind:href="solExplorer(solClaim.sig)" target="_blank" rel="noopener" class="underline">View transaction</a></p>
@endif
                <div class="info-box-hold" x-show="isCollectionOwner() && listedFlobits().flobits > 0" style="display: none">
                    <div class="info-box no-wrap">
                        <div class="panel-left">
                            <div>
                                <strong class="title">Airdrops on listed Flovatars</strong>
                                <div>
                                    <p x-text="listedFlobitsText()"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="info-box-hold" x-show="isCollectionOwner() && !isDapperWallet()">
                    <div class="info-box no-wrap">
                        <div class="panel-left">
                            <div>
                                <strong class="title">ÐUST</strong>
                                <div class="input-wrap md">
                                    <div>
                                        <input type="number" min="0.0" step="0.1" placeholder="0.00" x-model="sendDustAmount">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <strong class="title">Wallet Address</strong>
                                <div class="input-wrap">
                                    <div>
                                        <input type="text" placeholder="{!! \App\Support\CollectionCards::x('send.placeholder', '0x0000000000000000') !!}" x-model="sendDustAddress">
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div class="panel-end">
                            <div class="panel-button">
                                <button @click.prevent.stop="sendDust()" class="btn grey"><span class="inner"><span class="short-label">SEND</span><span class="long-label">SEND ÐUST</span></span></button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="info-box-hold" x-show="isDapperWallet()">
                    <div class="info-box no-wrap">
                        <div class="panel-left">
                            <div>
                                <strong class="title">Account Linking</strong>
                                <div>
                                    <p x-show="!hasParentAccount()">You can request to Dapper to enable Account Linking on your wallet to connect a non-custodial one and be able to claim ÐUST there.</p>
                                    <p x-show="hasParentAccount()">Congratulations! You have a parent account linked to your Dapper wallet. Log in with that account to claim ÐUST and Flobit airdrops also for the Flovatar in this wallet.</p>
                                </div>
                            </div>
                        </div>

                        <div class="panel-end">
                            <div class="panel-button">
                                <a x-show="!hasParentAccount()" x-bind:href="'mailto:developers@dapperlabs.com?subject=Account Linking&body=Dapper Wallet Address - '+currentAddressCollection()+'%0D%0A%0D%0AI am requesting access to Dapper\'s Account Linking portal for the above Dapper Wallet.%0D%0A%0D%0AThank you'" class="btn pink-alt"><span class="inner"><span class="short-label">LINK ACC.</span><span class="long-label">LINK ACCOUNT</span></span></a>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="info-box-hold" x-show="!isDapperWallet() && hasChildAccounts()">
                    <div class="info-box no-wrap">
                        <div class="panel-left">
                            <div>
                                <strong class="title">Account Linking</strong>
                                <div>
                                    <p>You have the following wallets linked as children account: <span x-text="childAddresses().join(' ')"></span>. Please click the button on the right to claim the $DUST for all the Flovatars in those wallets.</p>
                                    <p x-show="isCollectionOwner() && childFlobits() > 0" style="display: none" x-text="childFlobits() + (childFlobits() == 1 ? ' Flobit airdrop waits' : ' Flobit airdrops wait') + ' in the Inbox of ' + childFlobitFlovatars() + (childFlobitFlovatars() == 1 ? ' Flovatar' : ' Flovatars') + ' in those wallets. Claim Flobits sends ' + (childFlobits() == 1 ? 'it' : 'them') + ' to the linked wallet that holds the Flovatar.'"></p>
                                    <p x-show="isCollectionOwner() && childrenWithoutFlobitCollection().length > 0" style="display: none" x-text="'No Flobit collection yet in ' + childrenWithoutFlobitCollection().join(' ') + ': log in once with that wallet on Flovatar to set it up, then claim its Flobits here.'"></p>
                                    <p x-show="claimRun.kind == 'child' && (claimRun.active || claimRun.failed || claimRun.finished)" style="display: none" x-text="claimRun.finished ? ('Delivered ' + claimRun.flobits + ' Flobits to your linked wallets.') : claimProgressText()"></p>
                                    <div class="claim-flow-notice" x-show="isCollectionOwner() && flowNoticeText('child')" style="display: none">
                                        <p x-text="flowNoticeText('child')"></p>
                                        <a href="https://wallet.flow.com" target="_blank" rel="noopener" class="btn btn-sm pink-alt"><span class="inner">Get FLOW</span></a>
                                        <button type="button" @click.prevent.stop="copyClaimAddress()" class="btn btn-sm pink-alt"><span class="inner" x-text="flowAddressCopied ? 'Address copied' : 'Copy wallet address'"></span></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="panel-end">
                            <div class="panel-button">
                                <button @click.prevent.stop="claimAllChildDustWithIds()" class="btn pink-alt"><span class="inner"><span class="short-label">CLAIM</span><span class="long-label">CLAIM ÐUST</span></span></button>
                                <button x-show="isCollectionOwner() && childFlobits() > 0" style="display: none" @click.prevent.stop="claimChildFlobits()" x-bind:disabled="claimRun.active" class="btn pink-alt"><span class="inner"><span class="short-label">FLOBITS</span><span class="long-label">CLAIM FLOBITS</span></span></button>
                            </div>
                        </div>
                    </div>
                </div>
                @endif

@if(\App\Support\CollectionCards::isSolana() && ! \App\Support\PortalMode::rehearsal())
                @include('sol-site.partials.collection-still-on-flow')
@endif

                <div class="collection">
                    <div class="title-row">
                        <h2>Your Collection</h2>
                    </div>
                    <div class="collection-select">
                        <select x-model="activeTab">
                            <option value="flovatar" x-text="'Flovatar ('+flovatarCountTotal()+')'"></option>
                            <option value="flobot" x-text="'Flobot ('+flobotCountTotal()+')'"></option>
                            <option value="collectible" x-text="'Psyche Likee ('+collectibleCountTotal()+')'"></option>
                            <option value="spark" x-text="'Sparks & Boosters ('+sparkCountTotal()+')'"></option>
                            <option value="flobit" x-text="'Flobits ('+flobitCountTotal()+')'"></option>
                            <option value="terrakit" x-text="'Terrakits ('+terrakitCountTotal()+')'"></option>
                            <option value="pack" x-text="'Packs ('+packCountTotal()+')'"></option>
@if(! \App\Support\CollectionCards::isSolana() && config('flovatar.collectionSportvatarTab'))
                            <option value="sportvatar" x-text="'Sportvatar'"></option>
@endif
@if(\App\Support\Islands::enabled() || \App\Support\CollectionCards::isSolana())
                            <option value="islands">Asteroid Islands</option>
@endif
@if(\App\Support\CollectionCards::isSolana() && \App\Support\CrossChain::fubListed())
                            <option value="funs" x-text="'F.U.N.s ('+solFuns.length+')'"></option>
@endif
                        </select>
                        <ul class="collection-list">
                            <li x-bind:class="activeTab == 'flovatar' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'flovatar'">Flovatars  <span class="count" x-text="flovatarCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'flobot' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'flobot'">Flobots  <span class="count" x-text="flobotCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'collectible' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'collectible'">Psyche Likee  <span class="count" x-text="collectibleCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'spark' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'spark'">Sparks & Boosters  <span class="count" x-text="sparkCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'flobit' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'flobit'">Flobits  <span class="count" x-text="flobitCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'terrakit' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'terrakit'">Terrakits  <span class="count" x-text="terrakitCountTotal()"></span></button></li>
                            <li x-bind:class="activeTab == 'pack' ? 'active' : ''"><button @click.prevent.stop="activeTab = 'pack'">Packs  <span class="count" x-text="packCountTotal()"></span></button></li>
@if(! \App\Support\CollectionCards::isSolana() && config('flovatar.collectionSportvatarTab'))
                            <li x-bind:class="activeTab == 'sportvatar' ? 'active' : ''"  x-show="loggedIn()"><button @click.prevent.stop="activeTab = 'sportvatar'">Sportvatars </button></li>
@endif
@if(\App\Support\Islands::enabled() && ! \App\Support\CollectionCards::isSolana())
                            <li x-bind:class="activeTab == 'islands' ? 'active' : ''" data-islands="collection-tab"><button @click.prevent.stop="activeTab = 'islands'">Islands</button></li>
@endif
@if(\App\Support\CollectionCards::isSolana())
                            <li x-bind:class="activeTab == 'islands' ? 'active' : ''" data-islands="collection-tab"><button @click.prevent.stop="activeTab = 'islands'">Islands  <span class="count" x-text="solIslands.length"></span></button></li>
@if(\App\Support\CrossChain::fubListed())
                            <li x-bind:class="activeTab == 'funs' ? 'active' : ''" data-sol-collection="funs-tab"><button @click.prevent.stop="activeTab = 'funs'">F.U.N.s  <span class="count" x-text="solFuns.length"></span></button></li>
@endif
@endif
                        </ul>
                    </div>
                </div>

                @if(config('flovatar.dustEnabled') && !$xcLock)
                <div class="upgrade-bar" x-show="activeTab == 'flobit'">
                    <div class="files">
                        <div class="custom-scroll">
                            <div class="inner">
                                <template x-for="burnable in burnList" :key="burnable.id">
                                    <div class="file">
                                        <div class="card" x-bind:class="burnable.metadata ? burnable.metadata.rarity : burnable.rarity">
                                            <span class="close" @click.prevent.stop="removeFlobitToUpgrade(burnable)"><i class="icon-close"></i></span>
                                            <div class="img-hold builder-component-thumb">
                                                <img x-bind:src="burnable.metadata ? '/api/image/template/'+burnable.metadata.templateId : '/api/image/template/'+burnable.templateId">
                                            </div>
                                        </div>
                                    </div>
                                </template>
                                <template x-for="burnable in emptyBurnListItems()" :key="burnable">
                                    <div class="file"></div>
                                </template>
                            </div>
                        </div>
                    </div>

                    <div class="info">
                        <button @click.prevent.stop="showUpgradeFlobitModal = true" class="btn pink-alt" x-bind:disabled="burnList.length < 10 || !flowUpg.enabled"><span class="inner"><span class="upgradeBtnText" x-text="(burnList.length == 10) ? 'Upgrade Flobits' : 'Upgrade '+burnList.length+' / 10'"></span>  <span class="icon-upgrade"></span></span></button>
                        <a href="#" class="help" x-show="false"><span class="icon-help"></span></a>
@if(\App\Support\CollectionCards::isSolana())
                        <p class="sol-coll-note" data-sol-collection="upgrade-note" x-text="solUpgNote()">Flobit upgrades are not on Solana yet.</p>
                        <p class="sol-coll-note" data-sol-collection="upgrade-pending" x-show="solUpg.pending.length && !showUpgradeFlobitModal" x-cloak>
                            <span x-text="solUpg.pending.length == 1 ? 'You have an upgrade waiting to be revealed.' : 'You have ' + solUpg.pending.length + ' upgrades waiting to be revealed.'"></span>
                            <button type="button" class="btn btn-sm btn-pink" @click.prevent.stop="solUpgResume()"><span class="inner">Reveal</span></button>
                        </p>
@endif
                    </div>
                </div>
@unless(\App\Support\CollectionCards::isSolana())
                <div class="flow-upg-notes" data-flow-upgrader="notes" x-show="activeTab == 'flobit' && ((flowUpg.pending.length && !showUpgradeFlobitModal) || !flowUpg.enabled)" x-cloak>
                    <p class="flow-upg-note" data-flow-upgrader="pending" x-show="flowUpg.pending.length && !showUpgradeFlobitModal">
                        <span x-text="flowUpg.pending.length == 1 ? 'You have an upgrade waiting to be revealed.' : 'You have ' + flowUpg.pending.length + ' upgrades waiting to be revealed.'"></span>
                        <button type="button" class="btn btn-pink" @click.prevent.stop="flowUpgResume()"><span class="inner">Reveal</span></button>
                    </p>
                    <p class="flow-upg-note" data-flow-upgrader="paused" x-show="!flowUpg.enabled">Flobit upgrades are paused right now.</p>
                </div>
                <p class="flow-upg-pool" data-flow-upgrader="pool-link" x-show="activeTab == 'flobit'" x-cloak><span class="flow-upg-rule" data-flow-upgrader="rule">All 10 from the same slot (e.g. 10 hats) &rarr; you get that slot.</span> <a href="/upgrader">See what&rsquo;s in the Upgrader &rarr;</a></p>
@endunless
@if(\App\Support\CollectionCards::isSolana() && \App\Chain\Solana\SolSite::upgraderPageEnabled())
                <p class="flow-upg-pool" data-sol-collection="pool-link" x-show="activeTab == 'flobit'" x-cloak><span class="flow-upg-rule" data-flow-upgrader="rule">All 10 from the same slot (e.g. 10 hats) &rarr; you get that slot.</span> <a href="/upgrader">See what&rsquo;s in the Upgrader &rarr;</a></p>
@endif
                @endif

                <div x-show="activeTab == 'flovatar'" data-grid="flovatar">
                    @include('partials.filters-collection-flovatar')
                    <div class="flovatar-card-list">
                        <template x-for="flovatar in paged('flovatar')" :key="flovatar.id">
                            @include('partials.flovatar')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'flovatar'])
                    <div x-show="flovatars.length == 0 && flovatarSales.length == 0">
                        <span class="no-results-msg">No Flovatars yet. <a href="/builder" class="underline">Go create some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'flobot'" data-grid="flobot">
                    @include('partials.filters-collection-flobot')
                    <div class="flovatar-card-list">
                        <template x-for="flobot in paged('flobot')" :key="flobot.id">
                            @include('partials.flobot')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'flobot'])
                    <div x-show="flobots.length == 0">
                        <span class="no-results-msg">No Flobots yet. <a href="/builder/flobot" class="underline">Go create some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'collectible'" data-grid="collectible">
                    @include('partials.filters-collection-collectible')
                    <div class="flovatar-card-list">
                        <template x-for="collectible in paged('collectible')" :key="collectible.id">
                            @include('partials.collectible')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'collectible'])
                    <div x-show="collectibles.length == 0">
                        <span class="no-results-msg">No Psyche Likee yet. <a href="/builder/dust" class="underline">Go create some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'spark'" data-grid="spark">
                    @include('partials.filters-collection-booster')
                    <div class="flovatar-card-list">
                        <div class="col" x-show="groupCategory('spark', 'common') && sparkCount>0">
                            <a href="#" @click.prevent.stop="groupSpark = false" class="card stack">
                                <div class="img-hold">
                                    <img x-bind:src="tplImg('spark', 458)" alt="spark" />
                                </div>
                                <div class="wrap">
                                    <dl>
                                        <dt>Type</dt>
                                        <dd>Spark</dd>
                                        <dt>Rarity</dt>
                                        <dd>Common</dd>
                                        <dt>Count</dt>
                                        <dd x-text="sparkCount"></dd>
                                        <dt>On sale</dt>
                                        <dd x-text="sparkSaleCount"></dd>
                                    </dl>
                                </div>
                                <span x-show="sparkSaleCount>0" class="icon-cart"></span>
                            </a>
                        </div>
                        <div class="col" x-show="groupCategory('boost', 'rare') && rareCount>0">
                            <a href="#" @click.prevent.stop="groupBoosterRare = false" class="card stack rare">
                                <div class="img-hold">
                                    <img x-bind:src="tplImg('rare', 75)" alt="rare booster"  />
                                </div>
                                <div class="wrap">
                                    <dl>
                                        <dt>Type</dt>
                                        <dd>Booster</dd>
                                        <dt>Rarity</dt>
                                        <dd>Rare</dd>
                                        <dt>Count</dt>
                                        <dd x-text="rareCount"></dd>
                                        <dt>On sale</dt>
                                        <dd x-text="rareSaleCount"></dd>
                                    </dl>
                                </div>
                                <span x-show="rareSaleCount>0" class="icon-cart"></span>
                            </a>
                        </div>
                        <div class="col" x-show="groupCategory('boost', 'epic') && epicCount>0">
                            <a href="#" @click.prevent.stop="groupBoosterEpic = false" class="card stack epic">
                                <div class="img-hold">
                                    <img x-bind:src="tplImg('epic', 73)" alt="epic booster" />
                                </div>
                                <div class="wrap">
                                    <dl>
                                        <dt>Type</dt>
                                        <dd>Booster</dd>
                                        <dt>Rarity</dt>
                                        <dd>Epic</dd>
                                        <dt>Count</dt>
                                        <dd x-text="epicCount"></dd>
                                        <dt>On sale</dt>
                                        <dd x-text="epicSaleCount"></dd>
                                    </dl>
                                </div>
                                <span x-show="epicSaleCount>0" class="icon-cart"></span>
                            </a>
                        </div>
                        <div class="col" x-show="groupCategory('boost', 'legendary') && legendaryCount>0">
                            <a href="#" @click.prevent.stop="groupBoosterLegendary = false" class="card stack legendary">
                                <div class="img-hold">
                                    <img x-bind:src="tplImg('legendary', 74)" alt="legendary booster" />
                                </div>
                                <div class="wrap">
                                    <dl>
                                        <dt>Type</dt>
                                        <dd>Booster</dd>
                                        <dt>Rarity</dt>
                                        <dd>Legendary</dd>
                                        <dt>Count</dt>
                                        <dd x-text="legendaryCount"></dd>
                                        <dt>On sale</dt>
                                        <dd x-text="legendarySaleCount"></dd>
                                    </dl>
                                </div>
                                <span x-show="legendarySaleCount>0" class="icon-cart"></span>
                            </a>
                        </div>

                        <template x-for="component in paged('spark')" :key="component.id">
                            @include('partials.component-collection')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'spark'])
                    <div x-show="componentsSparkBooster().length == 0">
                        <span class="no-results-msg">No Spark or Boosters here. <a href="/marketplace" class="underline">Go get some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'flobit'" data-grid="flobit">
                    @include('partials.filters-collection-flobit')
                    <div class="flovatar-card-list">


                        <template x-for="component in paged('flobit')" :key="(component && component.id) ? component.id : ((component && component.templateId && component.name) ? component.name+component.templateId : component)">
                            @include('partials.component-collection')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'flobit'])
                    <div x-show="componentsFlobit().length == 0">
                        <span class="no-results-msg">No Flobits here. <a href="/marketplace" class="underline">Go get some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'terrakit'" data-grid="terrakit">
                    @include('partials.filters-collection-terrakit')
                    <div class="flovatar-card-list">
                        <template x-for="flobit in componentsStackedTerraKit()" :key="flobit.templateId">
                            <div class="col" x-show="groupTerraKit[flobit.templateId]">
                                <a href="#" @click.prevent.stop="groupTerraKit[flobit.templateId] = false" class="card stack" x-bind:class="flobit.rarity">
                                    <div class="img-hold">
                                        <img x-bind:src="{!! \App\Support\CollectionCards::x('stack.img', "'/api/image/template/'+flobit.templateId", 'flobit') !!}" alt="flobit" />
                                    </div>
                                    <div class="wrap">
                                        <dl>
                                            <dt x-text="flobit.category"></dt>
                                            <dd x-text="flobit.name"></dd>
                                            <dt>Rarity</dt>
                                            <dd x-text="flobit.rarity"></dd>
                                            <dt>Count</dt>
                                            <dd x-text="flobit.count"></dd>
                                            <dt>On sale</dt>
                                            <dd x-text="flobit.salesCount"></dd>
                                        </dl>
                                    </div>
                                    <span x-show="flobit.salesCount>0" class="icon-cart"></span>
                                </a>
                            </div>
                        </template>
                        <template x-for="component in paged('terrakit')" :key="component.id">
                            @include('partials.component-collection')
                        </template>
                    </div>
                    @include('partials.collection-pager', ['tab' => 'terrakit'])

                    <div x-show="componentsTerraKit().length == 0">
                        <span class="no-results-msg">No TerraKit NFTs here. <a href="/marketplace" class="underline">Go get some!</a></span>
                    </div>
                </div>


                <div x-show="activeTab == 'pack'">
                    <div class="flovatar-card-list">
                        <template x-for="pack in packs" :key="pack">
                            @include('partials.pack')
                        </template>
                        {{-- Pack Rewind (testnet): Sportvatar packs next to the Flovatar ones; opened on /pack-rewind --}}
                        <template x-for="sp in sportPacks" :key="'sv' + sp.packId">
                            <div class="col" data-rewind="sv-pack">
                                <a x-bind:href="isCollectionOwner() ? sportPackUrl(sp) : '#'" @click="if(!isCollectionOwner()){ $event.preventDefault(); }" class="card" x-bind:class="sportPackClass(sp)">
                                    <div class="img-hold">
                                        <img x-bind:src="sp.art || '/images/pack-rewind/sv-common.svg'" x-bind:alt="sp.title || 'Sportvatar pack'" />
                                    </div>
                                    <div class="wrap">
                                        <dl>
                                            <dt>Mint</dt>
                                            <dd x-text="'#' + sp.packId"></dd>
                                            <dt>Type</dt>
                                            <dd x-text="sp.title ? sp.title.replace(/ Pack$/, '') : 'Sportvatar'"></dd>
                                        </dl>
                                    </div>
                                </a>
                            </div>
                        </template>
                    </div>
                    <div x-show="packCountTotal() == 0">
                        <span class="no-results-msg">No Packs yet. Please wait for our next drop to buy some!</span>
                    </div>
                </div>

@if(\App\Support\Islands::enabled() && ! \App\Support\CollectionCards::isSolana())
                {{-- Asteroid Islands of this address (resources/js/app/islands.js islandsCollection; indexer DB) --}}
                <div x-show="activeTab == 'islands'" x-data="islandsCollection()" data-islands="collection">
                    <div class="flovatar-card-list isl-collection">
                        <template x-for="i in isl" :key="i.id">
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
                    <div x-show="islStatus === 'done' && !isl.length">
                        <span class="no-results-msg">No Asteroid Islands here. <a href="/islands/build" class="underline">Redeem a TerraKit</a>.</span>
                    </div>
                </div>
@endif
@if(\App\Support\CollectionCards::isSolana())
                @include('sol-site.partials.collection-islands-funs')
@endif

@if(config('flovatar.collectionSportvatarTab'))
                <div x-show="activeTab == 'sportvatar'" x-show="loggedIn()">
                    <div class="flovatar-card-list">

                        {{-- Server login state comes from /login/nonce (serverAuthenticated): this page is edge-cached. --}}
                        <button x-show="loggedIn() && !serverAuthenticated" @click.prevent.stop="if(loggedIn()){window.createSignature(window.loginMessage)}" class="btn-o">Verify Account to Redeem the Packs</button>
                        <button @click.prevent.stop="getSportvatarCodes()" x-show="serverAuthenticated && (!sportpacks || !sportpacks.length)" class="btn-o btn-show-pack-code">Show my Sportvatar packs</button>
                        <div x-show="sportpacks && sportpacks.length" class="pack-code">
                            <p x-text="'You have ' + sportpacks.length + ' free Sportvatar pack' + (sportpacks.length == 1 ? '' : 's') + ' to claim. Old pack codes no longer work: connect this same wallet on Sportvatar to claim, no code needed.'"></p>
                            <a target="_blank" rel="noopener" href="{{ rtrim(config('flovatar.sportvatarUrl'), '/') }}/pack/claim" class="btn-o">Claim on Sportvatar</a>
                        </div>
                    </div>
                </div>
@endif


            </div>
        </div>

        @include('partials.powered-by')









        <div class="modal-wrapper pack-modal-wrapper jshidden" x-show="showMixedRarityModal">
            <div class="modal-content">
                <div class="modal-inner">
                    <div class="msg-box error">
                        <h2>MIXED RARITY</h2>
                        <p class="text-lg">You can only upgrade Flobits of the same rarity. <br> e.g. x10 Common Flobits or 10x Rare Flobits and so on.</p>
                        <div class="btn-hold">
                            <button @click.prevent.stop="showMixedRarityModal = false" class="btn btn-sm btn-red"><span class="inner">ok</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal-wrapper pack-modal-wrapper jshidden" x-show="showAirdropModal">
            <div class="modal-content">
                <div class="modal-inner">
                    <div class="modal-pack-box">
                        <button x-show="!fadePackOpening" @click.prevent.stop="showAirdropModal = false" class="close"><i class="icon-cross02"></i></button>
                        <div class="open-pack">
                            <div class="img-pack" x-bind:class="fadePackOpening ? 'fade-out' : ''" x-show="!fadePackCompleted">
                                @include('partials.pack-airdrop-svg')
                            </div>

                            <div class="flovatar-card-list pack-content" x-show="fadePackCompleted" x-bind:class="fadePackCompleted ? 'fade-in' : ''">
                                <template x-for="component in packNewComponents" :key="component.id">
                                    <div class="col">
                                        <a x-bind:href="'/components/'+component.id+'/'+address" class="card" x-bind:class="getRarityColorComponent(component)">
                                            <div class="img-hold component" x-bind:class="showTerraKit ? '' : 'builder-component-thumb'">
                                                <img x-bind:src="component.metadata ? '/api/image/template/'+component.metadata.templateId : '/api/image/template/'+component.templateId" />
                                            </div>
                                            <div class="wrap">
                                                <dl>
                                                    <dt x-text="getComponentCategory(component)"></dt>
                                                    <dd x-text="getComponentName(component)"></dd>
                                                    <dt>Rarity</dt>
                                                    <dd x-text="component.metadata ? component.metadata.rarity : component.rarity"></dd>
                                                    <dt>Mint</dt>
                                                    <dd x-text="getComponentMint(component)"></dd>
                                                    <dt>Sale Price</dt>
                                                    <dd x-html="component.price ? formatPrice(component.price)+' <span>Flow</span>' : 'Not for sale'" x-bind:class="component.price ? '' : 'text-red'"></dd>
                                                </dl>
                                            </div>
                                            <span x-show="component.price" class="icon-cart"></span>
                                        </a>
                                    </div>
                                </template>
                            </div>


                            <p class="claim-progress" x-show="!hidePackOpenBtn && !showPackAnimation && airdropClaimTxCount() > 1" style="display: none" x-text="'Your airdrops are claimed in ' + airdropClaimTxCount() + ' transactions: approve each one in your wallet.'"></p>
                            <p class="claim-progress" x-show="claimRun.kind != 'child' && ((claimRun.total > 1 && claimRun.active) || claimRun.failed)" style="display: none" x-text="claimProgressText()"></p>
                            <div class="claim-flow-notice" x-show="!showPackAnimation && isCollectionOwner() && flowNoticeText('own')" style="display: none">
                                        <p x-text="flowNoticeText('own')"></p>
                                        <a href="https://wallet.flow.com" target="_blank" rel="noopener" class="btn btn-sm pink-alt"><span class="inner">Get FLOW</span></a>
                                        <button type="button" @click.prevent.stop="copyClaimAddress()" class="btn btn-sm pink-alt"><span class="inner" x-text="flowAddressCopied ? 'Address copied' : 'Copy wallet address'"></span></button>
                                    </div>
                            <button x-show="!hidePackOpenBtn && !showPackAnimation && !showPackOpening && !fadePackOpening" @click.prevent.stop="claimAirdropFlobits()" class="btn btn-pink btn-lg"><span class="inner">Open Airdrop Pack</span></button>
                            <button x-show="fadePackCompleted" @click.prevent.stop="showAirdropModal = false" class="btn btn-pink btn-lg"><span class="inner">Back to your Collection</span></button>

                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal-wrapper pack-modal-wrapper jshidden"  x-show="showUpgradeFlobitModal">
            <div class="modal-content">
                <div class="modal-inner">
                    <div class="msg-box" x-show="showUpgradeFlobitModalComplete">
                        <h2 x-text="flowUpg.state == 'done' ? 'Flobit upgraded!' : (flowUpg.state == 'refunded' ? 'Upgrade refunded' : (flowUpg.state ? 'Step 2 of 2: reveal' : 'Flobits Upgraded'))">Flobits Upgraded</h2>
                        <p class="text-lg" x-show="!flowUpg.state">
                            Congratulations! <br>
                            You successfully upgraded 10 Flobits to 1 of a higher rarity tier. <br>
                            Now check in your Inbox to see what you received!
                        </p>
                        <div class="flow-upgrade-steps" data-flow-upgrader="steps" x-show="flowUpg.state" x-cloak>
                            <p class="text-lg" x-show="flowUpg.state == 'revealing'">Your 10 Flobits and 20Ð are committed. Revealing your new Flobit&hellip;</p>
                            <p x-show="flowUpg.state == 'revealing' || flowUpg.state == 'ready'" x-text="flowUpg.request ? 'Upgrade #' + flowUpg.request.requestId + ' (' + flowUpg.request.inputRarity + ' → ' + flowUpg.request.outputRarity + ')' : ''"></p>
                            <div class="flow-upgrade-spinner" x-show="flowUpg.state == 'revealing'"><span class="icon-upgrade"></span></div>
                            <p class="text-lg" x-show="flowUpg.state == 'ready'">Your new Flobit is ready to be revealed. The result was fixed when you committed: revealing only shows it. You can also close this window and reveal it later from this page.</p>
                            <button type="button" x-show="flowUpg.state == 'ready'" @click.prevent.stop="flowUpgReveal()" class="btn btn-pink btn-md"><span class="inner">Reveal my Flobit</span></button>
                            <template x-if="flowUpg.state == 'done' && flowUpg.result">
                                <div class="flovatar-card-list">
                                    <a class="card" x-bind:class="flowUpg.result.rarity" x-bind:href="'/components/' + flowUpg.result.id">
                                        <div class="img-hold builder-component-thumb" x-show="flowUpg.result.templateId"><img x-bind:src="'/api/image/template/' + flowUpg.result.templateId" alt=""></div>
                                        <strong x-text="flowUpg.result.name"></strong>
                                        <span x-text="flowUpg.result.rarity + ' · #' + flowUpg.result.id"></span>
                                    </a>
                                </div>
                            </template>
                            <p class="text-lg" x-show="flowUpg.state == 'done'">It is waiting in your Inbox: claim it from there.</p>
                            <p class="text-lg" x-show="flowUpg.state == 'refunded'">The pool for this rarity ran out, so your 10 Flobits and 20Ð went back to your Inbox.</p>
                        </div>
                        <div class="btn-hold">
                            <button @click.prevent.stop="flowUpgClose()" class="btn btn-pink btn-md"><span class="inner">Close</span></button>
                        </div>
                    </div>

                    <div class="modal-pack-box modal-airdrop" x-show="!showUpgradeFlobitModalComplete">
                        <button @click.prevent.stop="showUpgradeFlobitModal = false" class="close"><i class="icon-cross02"></i></button>

                        <div>
                            <div class="flovatar-card-list" x-show="!showUpgradeFlobitModalComplete">

                                <template x-for="component in burnList" :key="component.id">
                                    @include('partials.component')
                                </template>

                            </div>

                        </div>

                        <button @click.prevent.stop="upgradeFlobits" x-show="!upgradeFlobitsStarted" class="btn btn-pink btn-md"><span class="inner">Burn 10 Flobits + 20Ð to Upgrade</span></button>
@if(\App\Support\CollectionCards::isSolana())
                        {{-- Solana: 2 steps (commit → oracle → reveal), resources/js/sol-collection/index.js solUpg* --}}
                        <div class="sol-upgrade-steps" data-sol-collection="upgrade-steps" x-show="solUpg.state" x-cloak>
                            <p class="text-lg" x-text="solUpg.text"></p>
                            <p x-show="solUpg.sig"><a x-bind:href="solExplorer(solUpg.sig)" target="_blank" rel="noopener">Burn transaction</a></p>
                            <div class="sol-upgrade-spinner" x-show="solUpg.state == 'revealing'"><span class="icon-upgrade"></span></div>
                            <button type="button" x-show="solUpg.state == 'ready'" @click.prevent.stop="solUpgReveal()" class="btn btn-pink btn-md"><span class="inner">Reveal my Flobit</span></button>
                            <button type="button" x-show="solUpg.state == 'slow'" @click.prevent.stop="solUpgWait(solUpg.request)" class="btn btn-pink btn-md"><span class="inner">Check again</span></button>
                            <div class="flovatar-card-list" x-show="solUpg.state == 'done' && solUpg.result">
                                <template x-if="solUpg.result">
                                    <a class="card" x-bind:class="solUpg.result.rarity" x-bind:href="'/components/' + solUpg.result.id">
                                        <div class="img-hold builder-component-thumb"><img x-bind:src="solUpg.result.image" alt=""></div>
                                        <strong x-text="solUpg.result.name"></strong>
                                        <span x-text="solUpg.result.rarity + ' · #' + solUpg.result.id"></span>
                                    </a>
                                </template>
                            </div>
                            <button type="button" x-show="solUpg.state == 'done' || solUpg.state == 'slow'" @click.prevent.stop="solUpgClose()" class="btn btn-pink btn-md"><span class="inner">Close</span></button>
                        </div>
@endif
                    </div>
                </div>
            </div>
        </div>





        <div class="modal-wrapper pack-modal-wrapper jshidden" x-show="showPackModal">
            <div class="modal-content">
                <div class="modal-inner">
                    <div class="modal-pack-box" x-bind:class="showGenesis ? 'is-genesis' : ''">
                        <button x-show="!fadePackOpening" @click.prevent.stop="showPackModal = false" class="close"><i class="icon-cross02"></i></button>
                        <div class="open-pack">
                            <div class="img-pack" x-show="!fadePackCompleted" x-bind:class="fadePackOpening ? 'fade-out' : ''">
                                {{-- Genesis Standard / Deluxe: the original 2021 loop + opening animations (mp4 from the 2021 GIFs) --}}
                                <template x-if="showGenesis">
                                    <div class="genesis-pack" data-pack="genesis">
                                        <video x-show="!genesisOpening" x-bind:src="'/images/pack-genesis/' + showGenesis + '-loop.mp4?v=2'" autoplay loop muted playsinline></video>
                                        <video x-ref="genesisOpen" x-show="genesisOpening" x-bind:src="'/images/pack-genesis/' + showGenesis + '-open.mp4?v=2'" preload="auto" muted playsinline></video>
                                    </div>
                                </template>
                                <template x-if="!showGenesis && showTerraKit">
                                    @include('partials.pack-terrakit-svg')
                                </template>
                                <template x-if="!showGenesis && !showTerraKit && showDustPack">
                                    @include('partials.pack-dust-svg')
                                </template>
                                <template x-if="!showGenesis && !showTerraKit && !showDustPack">
                                    @include('partials.pack-svg')
                                </template>
                            </div>
                            <div class="flovatar-card-list pack-content" x-show="fadePackCompleted" x-bind:class="fadePackCompleted ? 'fade-in' : ''">

                                <template x-for="component in packNewComponents" :key="component.id">
                                    <div class="col">
                                        <a x-bind:href="'/components/'+component.id+'/'+address" class="card" x-bind:class="getRarityColorComponent(component)">
                                            <div class="img-hold component" x-bind:class="showTerraKit ? '' : 'builder-component-thumb'">
                                                <img x-bind:src="component.metadata ? '/api/image/template/'+component.metadata.templateId : '/api/image/template/'+component.templateId" />
                                            </div>
                                            <div class="wrap">
                                                <dl>
                                                    <dt x-text="getComponentCategory(component)"></dt>
                                                    <dd x-text="getComponentName(component)"></dd>
                                                    <dt>Rarity</dt>
                                                    <dd x-text="component.metadata ? component.metadata.rarity : component.rarity"></dd>
                                                    <dt>Mint</dt>
                                                    <dd x-text="getComponentMint(component)"></dd>
                                                    <dt>Sale Price</dt>
                                                    <dd x-html="component.price ? formatPrice(component.price)+' <span>Flow</span>' : 'Not for sale'" x-bind:class="component.price ? '' : 'text-red'"></dd>
                                                </dl>
                                            </div>
                                            <span x-show="component.price" class="icon-cart"></span>
                                        </a>
                                    </div>
                                </template>

                            </div>

                            <button x-show="!hidePackOpenBtn && !showPackAnimation && !showPackOpening && !fadePackOpening" @click.prevent.stop="window.openPack(selectedPackToOpen); hidePackOpenBtn = true;" class="btn btn-pink btn-lg"><span class="inner">Open pack</span></button>
                            <a x-show="fadePackCompleted" x-bind:href="addressName ? '/collection/'+addressName : '/collection/'+address" class="btn btn-pink btn-lg"><span class="inner">Back to your Collection</span></a>
                        </div>
                    </div>
                </div>
            </div>


        </div>

    </div>


</x-guest-layout>
