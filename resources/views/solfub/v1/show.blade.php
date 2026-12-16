<x-guest-layout>
@include('solfub.v1.partials.head')
{{-- /fub/{id|address} on the Solana host: the testnet F.U.N. builder (resources/views/fub-v1/show.blade.php: one tab per
     layer, big preview, Randomize + Mint) on the FUB program on Solana (solfubBuilder). Everything is read from the chain
     in the browser; the buyer's wallet signs one plain v0 transaction that pays ĐUST and mints the F.U.N. --}}
<section class="isl fub flovatar-builder fub-shell sf" x-data="solfubBuilder(@js($ref))" data-fub="builder" data-solfub="builder">
    @include('solfub.partials.demo')
    <div class="flovatar-builder_bg"></div>
    <div class="flovatar-builder_frame">
        <div class="flovatar-builder_content">
            <div class="fub-shell_gate" x-show="!st">
                <div class="widget-frame"><div class="widget-content">
                    <p class="isl-crumbs"><a href="/fub">FUB</a> › <span x-text="'#' + ref"></span></p>
                    <p x-show="loading">Reading the FUB on Solana…</p>
                    <p class="isl-notice isl-error" x-show="error" x-text="error" x-cloak role="alert" data-fub="error"></p>
                </div></div>
            </div>
            <template x-if="st">
            <div class="fub-shell_wrap">
                {{-- ================= LEFT: options ================= --}}
                <div class="fub-shell_options">
                    <div class="fub-shell_info">
                        <div class="widget-frame"><div class="widget-content">
                            <div class="fub-info-head">
                                <p class="isl-crumbs"><a href="/fub">FUB</a> › <span x-text="'#' + f.id"></span> · <span x-text="'Solana ' + (BOOT.cluster || '')"></span></p>
                                <h1 x-text="name" data-fub="name"></h1>
                                <p class="fub-info-state">
                                    <span class="fub-badge" x-text="f.tier + ' FUB'"></span>
                                    <span class="fub-badge" x-text="f.minted + ' / ' + f.maxSupply.toLocaleString('en-US') + ' minted'" data-fub="minted-count"></span>
                                    <span class="fub-badge" x-text="'royalty ' + (f.royaltyBps / 100) + '%'"></span>
                                </p>
                            </div>
                            <div class="fub-info-text">
                                <p class="muted">by <a class="mono" :href="explorerAddr(f.creator)" target="_blank" rel="noopener" x-text="short(f.creator)"></a> · <a class="isl-link" :href="explorerAddr(address)" x-show="explorerAddr(address)" target="_blank" rel="noopener">on Solana Explorer</a></p>
                                <p class="muted" x-show="island" x-cloak data-fub="island">Built on island <a class="isl-link" :href="island ? island.url : '#'" x-text="island ? island.designation : ''"></a></p>
                                <p class="fub-info-desc" x-show="meta && meta.description" x-text="meta ? meta.description : ''" :title="meta ? meta.description : ''"></p>
                            </div>
                        </div></div>
                        <span class="connector"></span>
                    </div>

                    <div class="fub-shell_panel">
                        <div class="widget-frame">
                            <div class="fub-shell_tabs" role="tablist" aria-label="Layers">
                                <template x-for="l in layers" :key="l.key">
                                    <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: layer === l.key}" :aria-selected="layer === l.key" @click="layer = l.key"><span class="inner" x-text="l.name + (l.required ? '' : ' (optional)')"></span></button>
                                </template>
                            </div>
                            <template x-for="p in problems"><p class="isl-notice isl-error" x-text="p" data-fub="problem"></p></template>
                            <p class="isl-notice isl-error" x-show="error" x-text="error" x-cloak role="alert" data-fub="error"></p>
                            <p class="isl-notice isl-n-ok" x-show="minted" x-cloak data-fub="minted" role="status">Minted! <a :href="minted ? funUrl(minted.serial) : '#'" x-text="minted ? 'See F.U.N. #' + minted.serial : ''"></a> <a class="isl-link" x-show="minted && explorerTx(minted.signature)" :href="minted ? explorerTx(minted.signature) : '#'" target="_blank" rel="noopener">View the transaction</a></p>

                            <div class="widget-content scrollable-frame">
                                <div class="scroll-y" tabindex="-1">
                                    <template x-for="l in layers" :key="'g' + l.key">
                                        <div class="fub-items fub-pad" x-show="layer === l.key" role="tabpanel">
                                            <template x-for="it in l.items" :key="it.id">
                                                <button class="fub-item" :class="{on: picks[l.key] === it.id, off: it.soldOut || it.suspended}" @click="pick(l, it)" data-fub="item">
                                                    <div class="fub-thumb"><img :src="it.img" :alt="it.name" loading="lazy"></div>
                                                    <b x-text="it.name"></b>
                                                    <small x-text="fmtDust(it.price) + (it.cap ? ' · ' + it.minted + '/' + it.cap : '')"></small>
                                                    <small x-show="it.ai">AI-assisted</small>
                                                </button>
                                            </template>
                                            <p class="muted" x-show="!l.items.length">No items yet.</p>
                                        </div>
                                    </template>
                                    <div class="fub-pad">
                                        <p class="muted" x-show="chosen.length" x-text="quoteLine" data-fub="quote"></p>
                                        <p class="muted" x-show="wallet" x-text="'Your ĐUST: ' + (dust === null ? '…' : fmtDust(dust))" data-fub="balance"></p>
                                        <p class="isl-error" x-show="balanceProblem" x-text="balanceProblem"></p>
                                        <p class="muted sf-small" x-show="!wallet"><button class="isl-link" @click="openWallets()" data-fub="connect">Connect your Solana wallet</button> to mint.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span class="connector"></span>
                    </div>
                </div>

                {{-- ================= RIGHT: the big preview ================= --}}
                <div class="flovatar-machine fub-shell_machine">
                    <div class="widget-frame machine-frame no-bg">
                        <div class="widget-content machine-box no-bg">
                            <div class="machine fub-shell_stage">
                                <div class="flovatar-img"><img class="builder-svg" x-show="previewUrl" :src="previewUrl" alt="Your F.U.N. preview" data-fub="preview"></div>
                            </div>
                        </div>
                    </div>
                    <ul class="btns-list">
                        <li><button type="button" @click="dice()" class="btn btn-lilac btn-tall" title="Show a random combination"><span class="inner">Randomize</span></button></li>
                        <li><button type="button" @click="mint()" :disabled="!!busy || problems.length > 0" class="btn btn-green btn-tall fub-btn-wide" data-fub="mint"><span class="inner" x-text="(wallet ? 'Mint F.U.N. · ' : 'Connect to mint · ') + fmtDust(total)">Mint F.U.N.</span></button></li>
                    </ul>
                </div>
            </div>
            </template>
        </div>
    </div>
    {{-- the mint is done: confetti (party-js) + the new F.U.N. (Luca 16 Dec) --}}
    <template x-if="mintDone">
    <div class="fub-modal" @keydown.escape.window="closeMintDone()" data-fub="mint-done">
        <div class="fub-modal_back" @click="closeMintDone()" aria-hidden="true"></div>
        <div class="fub-modal_box sf-built sf-minted" role="dialog" aria-modal="true" aria-labelledby="fub-minted-title" aria-describedby="fub-minted-body" x-init="$nextTick(() => { const b = $el.querySelector('[data-fub=minted-see]'); b && b.focus(); })">
            <span class="sf-built-img sf-minted-img" x-show="mintDone.img"><img :src="mintDone.img" alt="Your new F.U.N."></span>
            <h3 id="fub-minted-title" x-text="'F.U.N. #' + mintDone.serial + ' is yours!'"></h3>
            <div id="fub-minted-body">
                <p x-text="'Minted on Solana' + (mintDone.name ? ' from \u201c' + mintDone.name + '\u201d' : '') + (mintDone.picks && mintDone.picks.length ? ': ' + mintDone.picks.join(', ') + '.' : '.')"></p>
                <p class="muted"><a class="isl-link" x-show="explorerTx(mintDone.signature)" :href="explorerTx(mintDone.signature)" target="_blank" rel="noopener">View the transaction</a></p>
            </div>
            <div class="fub-modal_actions">
                <button type="button" class="fub-btn alt" @click="closeMintDone()" data-fub="minted-again">Mint another</button>
                <a class="fub-btn" :href="funUrl(mintDone.serial)" data-fub="minted-see" x-text="'See F.U.N. #' + mintDone.serial"></a>
            </div>
        </div>
    </div>
    </template>
    @include('solfub.partials.wallet')
    <div class="fub-busy" x-show="busy || walletBusy" x-text="busy || walletBusy" x-cloak role="status"></div>
</section>
</x-guest-layout>
