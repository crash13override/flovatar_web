{{--
    Site v2 ĐUST page (App\Support\SiteV2): same sections and markup as dust.blade.php. ĐUST is spelled with Đ (U+0110),
    only shipped utilities are listed (no "coming soon" roadmap rows).
--}}
    <section class="hero-explore">
        <div class="container">
            <h1><span class="text-blue">Everything you need to know about ĐUST, the Flovatar token</span></h1>
            <div class="hero-content">
                <div class="col">
                    <p>Flovatar has its own utility token, known as <span class="text-blue">Star ĐUST</span> or just <span class="text-blue">ĐUST</span> for short.</p>
                </div>
                <div class="col">
                    <p>This page covers what ĐUST is, how you earn it and everything you can do with it today.</p>
                </div>
            </div>
            <div class="illustration tl">
                <img src="/images/planet-ring.png" width="110" alt="">
            </div>
            <div class="illustration br">
                <img src="/images/planet3.png" width="110" alt="">
            </div>
        </div>
    </section>

@if(\App\Support\SolanaData::enabled())
@include('sol-w1.dust-panel')
@endif
    <section class="explore-features dust-features">
        <div class="first-division">
            <div class="container">
                <div class="row alt">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl-dark.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <div class="tokens">
                                    <div class="token dust">
                                        <img src="/images/token-dust.png" width="220" alt="">
                                    </div>

                                    <div class="token dust2">
                                        <img src="/images/token-dust2.png" width="270" alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <h2>What is ĐUST?</h2>
                        <p>ĐUST is our own token: it unlocks key features within the Flovatar universe. 500 million tokens are released over a 10 year period, and the ĐUST you spend is permanently burned and removed from circulation.</p>
                    </div>
                </div>
                <div class="row">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl-dark.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <img src="/images/earning-dust.png" alt="" class="dust-stack">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <h2>How to earn ĐUST</h2>
                        <p>All owners of <span class="text-blue">Series 1</span> Flovatars earn ĐUST on a daily basis for a period of <span class="text-blue">10 years</span>. The higher the rarity score the more ĐUST a Flovatar will earn.</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="second-division top-slant">
            <div class="container">
                <div class="row alt">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap large">
                                <img src="/images/psyche-likee.svg" alt="" class="psyche-likee">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                    	<strong class="block-title">ĐUST Utilities</strong>
                        <h2>Create a Psyche Likee</h2>
                        <p>You need ĐUST to create a Psyche Likee, the adorable Flovatar companion, in the Builder.</p>
                    </div>
                </div>
                <div class="row">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap large">
                                <img src="/images/flobit-upgrade.svg" alt="" class="flobit-upgrade">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <strong class="block-title">ĐUST Utilities</strong>
                        <h2>Upgrade Flobits</h2>
                        <p>Pick x10 Flobits of the same rarity tier and burn them to upgrade to x1 new higher rarity Flobit.</p>
                    </div>
                </div>
                <div class="row alt">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <img src="/images/name-badge.svg" alt="" class="name-badge">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <strong class="block-title">ĐUST Utilities</strong>
                        <h2>Name your Flovatar</h2>
                        <p>You can give your Flovatar a name that will be with them forever as it will be written to the blockchain with guaranteed uniqueness.</p>
                    </div>
                </div>
                <div class="row">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <img src="/images/character-bio.png" alt="" class="dust-bio">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                    	<strong class="block-title">ĐUST Utilities</strong>
                        <h2>Write a Bio</h2>
                        <p>Create an evolving backstory for your Flovatar, that you can keep adding to over time.</p>
                    </div>
                </div>
                <div class="row alt">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <img src="/images/world-map.svg" alt="" class="world-map">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                    	<strong class="block-title">ĐUST Utilities</strong>
                        <h2>Add a Location</h2>
                        <p>Give your Flovatar a physical location, that places them on a global map, kind of like their place of birth or to follow them around in their travels.</p>
                    </div>
                </div>
                <div class="row">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                            	<img src="/images/3d-models-color-lonestar.png" width="350" alt="">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                    	<strong class="block-title">ĐUST Utilities</strong>
                        <h2>Unlock 3D Assets</h2>
                        <p>Download 3D models of your Flovatar to use in other applications or to physically bring it to life with a 3D printer.</p>
                    </div>
                </div>
@if(\App\Support\DustPage::desiglicious())
@include('partials.v2.dust-spend-desiglicious', ['rowClass' => 'row alt'])
@endif
            </div>
        </div>
        <div class="third-division top-slant">
            <div class="container">
                <div class="row alt">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl-dark.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap large">
                            	<img src="/images/dust-tradable-arrows.svg" alt="" class="tradable-arrows">
                                <img src="/images/dust-tradable.png" alt="" class="dust-tradable">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <strong class="block-title">On the market</strong>
                        <h2>Fully Tradable</h2>
@if(\App\Support\Chain::isSolana())
                        <p>On Solana, ĐUST is a standard Solana token that sits in your wallet{!! \App\Support\CrossChain::marketHere() ? ': swap it with SOL on the <a href="/get-dust">Get ĐUST</a> page' : '' !!}. On Flow it trades against FLOW on <a href="https://app.increment.fi/swap?in=A.1654653399040a61.FlowToken&out=A.921ea449dffec68a.FlovatarDustToken" target="_blank" rel="noopener">Increment.fi</a>.</p>
@elseif(\App\Support\SolanaPointers::enabled())
                        <p>Today ĐUST trades against FLOW on <a href="https://app.increment.fi/swap?in=A.1654653399040a61.FlowToken&out=A.921ea449dffec68a.FlovatarDustToken" target="_blank" rel="noopener">Increment.fi</a>. When the Portal opens, ĐUST crosses to Solana with the rest of the ecosystem.</p>
@else
                        <p>ĐUST is tradable against FLOW through a liquidity pool on <a href="https://app.increment.fi/swap?in=A.1654653399040a61.FlowToken&out=A.921ea449dffec68a.FlovatarDustToken" target="_blank" rel="noopener">Increment.fi</a>.</p>
@endif
                    </div>
                </div>
@if(\App\Support\SolanaPointers::enabled())
                <div class="row" id="dust-solana" data-portal="dust">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl-dark.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <div class="tokens">
                                    <div class="token dust">
                                        <img src="/images/token-dust.png" width="220" alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <strong class="block-title">Next stop</strong>
                        <h2>ĐUST moves to Solana</h2>
                        <p>ĐUST will be migrated to Solana. Once the Portal is live, the Flovatar ecosystem lives there: your Flovatars, your Flobits and your ĐUST.</p>
                        <a href="{{ \App\Support\SolanaPointers::portalHref() }}" class="btn-pink">Visit the Portal</a>
                    </div>
                </div>
@endif
@if(\App\Support\DustPage::solanaMarket())
@include('partials.v2.dust-spend-market', ['rowClass' => \App\Support\SolanaPointers::enabled() ? 'row alt' : 'row'])
@endif

                <div class="illustration planet">
                    <img src="/images/planet-ring.png" width="127" alt="">
                </div>
                <div class="illustration ufo">
                    <img src="/images/explore/ufo.png" width="244" alt="">
                </div>
            </div>
        </div>
    </section>


