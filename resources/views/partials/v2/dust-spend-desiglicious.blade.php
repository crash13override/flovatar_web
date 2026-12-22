{{-- /dust row "Design with Desiglicious" (App\Support\DustPage::desiglicious(), DUST_PAGE_DESIGLICIOUS_MODE). $rowClass = row | row alt --}}
                <div class="{{ $rowClass }}" id="dust-desiglicious" data-dust-section="desiglicious">
                    <div class="img-col">
                        <div class="img">
                            <div class="bg">
                                <img src="/images/feature-bg-swirl.svg" width="504" alt="" class="rotating">
                            </div>
                            <div class="wrap">
                                <img src="/images/flobits-img02.png" width="300" alt="">
                            </div>
                        </div>
                    </div>
                    <div class="txt-col">
                        <strong class="block-title">ĐUST Utilities</strong>
                        <h2>Design with Desiglicious</h2>
                        <p>Desiglicious 3000 is the AI vending machine in the FUB studio. Fill its tank with ĐUST, describe the items you want and it designs them for you: pick a Sip, a Gulp or a Sloooosh (20 Sloooosh a day), and you only pay for the work it actually does.</p>
                        <a href="{{ \App\Support\DustPage::desigliciousUrl() }}" class="btn-pink">Open Desiglicious</a>
                    </div>
                </div>
