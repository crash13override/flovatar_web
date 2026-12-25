<x-guest-layout>
    <x-slot name="title">Flobit Upgrader | Flovatar</x-slot>
    <x-slot name="description">Trade 10 Flobits of one rarity and 20 ĐUST for a random Flobit of the next rarity. See every Rare, Epic and Legendary Flobit still in the Upgrader.</x-slot>
    {{--
        Flobit Upgrader (UpgraderController, App\Support\UpgraderPool, resources/js/app/upgrader.js). Static shell on the
        headless site: the pool snapshot below is refreshed from /api/v2/upgrader/pool on load; the wallet part (picker,
        pending upgrades, reveal) runs in the browser only.
    --}}
    <script>
        window.upgraderPool = @json($pool);
    </script>

    <div class="upg-page" x-data="upgraderPage(window.upgraderPool)" x-init="init()" data-upgrader="page">
        <section class="hero-explore upg-hero">
            <div class="container">
                <h1><span class="text-blue">Flobit Upgrader</span></h1>
                <div class="hero-content">
                    <div class="col">
                        <p>Trade <span class="text-blue">10 Flobits</span> of the same rarity and <span class="text-blue">20 ĐUST</span> for 1 random Flobit of the next rarity: 10 Common make 1 Rare, 10 Rare make 1 Epic, 10 Epic make 1 Legendary.</p>
                    </div>
                    <div class="col">
                        <p>Two steps. <span class="text-blue">Commit</span>: your 10 Flobits and 20 ĐUST go in and the draw is locked. <span class="text-blue">Reveal</span>: a moment later you open it and the new Flobit lands in your Inbox.</p>
                    </div>
                </div>
                {{-- the same-slot rule (FlovatarComponentUpgrader v2 commitUpgrade + getCandidateIDs): category bucket of the output rarity while it has one, else the whole pool --}}
                <div class="upg-rule" data-upgrader="rule">
                    <h2 class="upg-rule__title">How the draw works</h2>
                    <ul class="upg-rule__list">
                        <li><strong>All 10 from the same slot</strong> (e.g. 10 hats) &rarr; you get a Flobit of that slot.</li>
                        <li><strong>Mixed slots</strong> &rarr; a random Flobit from any slot.</li>
                        <li>If the Upgrader has none left of your slot at that rarity, it draws from any slot.</li>
                    </ul>
                </div>
            </div>
        </section>

        <div class="container upg-wrap">
            <div class="upg-notes" data-upgrader="notes">
                <p class="upg-note upg-note--paused" data-upgrader="paused" x-show="!isOn()" @if($pool['enabled']) style="display: none" @endif>Flobit upgrades are paused right now. You can still see what is waiting in the Upgrader.</p>
                <p class="upg-note" data-upgrader="pending" x-show="pending.length && !modal.open" x-cloak>
                    <span x-text="pending.length == 1 ? 'You have an upgrade waiting to be revealed.' : 'You have ' + pending.length + ' upgrades waiting to be revealed.'"></span>
                    <button type="button" class="v2-btn upg-btn-sm" @click.prevent.stop="resume()">Reveal</button>
                </p>
                <p class="upg-note upg-note--muted" x-show="!loggedIn() && !userCheckLoading" x-cloak>
                    <span>Connect your wallet to upgrade your Flobits.</span>
                    <button type="button" class="v2-btn v2-btn--ghost upg-btn-sm" @click.prevent.stop="fcl.authenticate()">Connect wallet</button>
                </p>
                <p class="upg-note upg-note--muted" x-show="loggedIn() && address()" x-cloak>
                    <span x-text="walletLine()"></span>
                    <a class="v2-lnk" x-bind:href="'/collection/' + address()">My collection</a>
                </p>
            </div>

@foreach($pool['rarities'] as $r)
            <section class="upg-rarity upg-rarity--{{ $r['rarity'] }}" data-upgrader-rarity="{{ $r['rarity'] }}" x-data="{ r: '{{ $r['rarity'] }}', all: false }">
                <header class="upg-rarity__head">
                    <div class="upg-rarity__title">
                        <h2>{{ ucfirst($r['rarity']) }}</h2>
                        <p class="upg-rarity__count"><strong x-text="fmt(rar(r).available)">{{ number_format($r['available']) }}</strong> <span x-text="rar(r).available == 1 ? 'Flobit left' : 'Flobits left'">{{ $r['available'] == 1 ? 'Flobit left' : 'Flobits left' }}</span><span class="upg-rarity__designs" x-text="' · ' + rar(r).designs.length + (rar(r).designs.length == 1 ? ' design' : ' designs')"> · {{ count($r['designs']) }} {{ count($r['designs']) == 1 ? 'design' : 'designs' }}</span></p>
                        <p class="upg-rarity__slots" data-upgrader="slots-{{ $r['rarity'] }}">@foreach(['hat', 'accessory', 'eyeglasses', 'background'] as $cat)@if(! $loop->first)<span class="upg-slot__sep" aria-hidden="true"> · </span>@endif<span data-slot="{{ $cat }}" x-bind:class="{ 'is-zero': !slotN(r, '{{ $cat }}') }" @class(['upg-slot', 'is-zero' => ! ($r['categories'][$cat] ?? 0)])>{{ ucfirst($cat) }} <strong x-text="fmt(slotN(r, '{{ $cat }}'))">{{ number_format($r['categories'][$cat] ?? 0) }}</strong></span>@endforeach</p>
                    </div>
                    <div class="upg-rarity__action">
                        <button type="button" class="v2-btn upg-up-btn" data-upgrader="open-{{ $r['rarity'] }}"
                                x-bind:disabled="!!reason(r)" x-bind:aria-disabled="!!reason(r)"
                                @click.prevent.stop="openPicker(r)" @if(! $pool['enabled']) disabled @endif>
                            <span class="icon-upgrade" aria-hidden="true"></span> Upgrade to {{ ucfirst($r['rarity']) }}
                        </button>
                        <p class="upg-rarity__why" x-show="reason(r)" x-text="reasonText(r)">10 {{ ucfirst($r['input']) }} Flobits + 20 ĐUST</p>
                        {{-- fewer than 10: buy the missing ones with the marketplace sweep (partials/v2/market-cart) --}}
                        <a class="v2-btn v2-btn--ghost upg-btn-sm upg-buy-missing" data-upgrader="buy-missing-{{ $r['rarity'] }}" x-show="missing(r) && buyMissingText(r)" x-cloak
                           x-bind:href="buyMissingUrl(r)" x-text="buyMissingText(r)">Buy the missing Flobits</a>
                        <p class="upg-rarity__why" x-show="!reason(r)" x-cloak>10 {{ ucfirst($r['input']) }} Flobits + 20 ĐUST</p>
                    </div>
                </header>
                <ul class="upg-grid" data-upgrader="grid">
                    <template x-for="d in (all ? rar(r).designs : rar(r).designs.slice(0, 24))" :key="d.templateId">
                        <li class="upg-card" x-bind:class="r">
                            <a x-bind:href="'/flobits/' + d.templateId" x-bind:title="d.name">
                                <span class="upg-card__img" x-bind:class="{ 'is-layer': d.category != 'background' }"><img x-bind:src="thumb(d.templateId, d.category)" alt="" loading="lazy" width="160" height="160"></span>
                                <strong class="upg-card__name" x-text="d.name"></strong>
                                <span class="upg-card__meta"><span x-text="slot(d.category)"></span><span class="upg-card__left" x-text="'×' + fmt(d.count) + ' left'"></span></span>
                            </a>
                        </li>
                    </template>
                </ul>
                <p class="upg-rarity__empty" x-show="!rar(r).inPool" @if($r['inPool']) style="display: none" @endif>None left right now.</p>
                <p class="upg-rarity__more" x-show="rar(r).designs.length > 24 || rar(r).unknown" x-cloak>
                    <button type="button" class="v2-lnk" x-show="rar(r).designs.length > 24" @click="all = !all" x-text="all ? 'Show fewer' : 'Show all ' + rar(r).designs.length + ' designs'"></button>
                    <span x-show="rar(r).unknown" x-text="'+' + fmt(rar(r).unknown) + (rar(r).designs.length ? ' more' : '') + ' still being listed'"></span>
                </p>
            </section>
@endforeach
            <p class="upg-foot" x-show="pool.updatedAt" x-cloak>Live from the Upgrader contract<span x-show="pool.pendingTotal" x-text="' · ' + pool.pendingTotal + ' upgrades being revealed'"></span><span x-show="pool.stale"> · last known numbers</span>.</p>
        </div>

        {{-- picker + commit/reveal steps (one dialog) --}}
        <div class="upg-modal" x-show="modal.open" x-cloak data-upgrader="modal" role="dialog" aria-modal="true" @keydown.escape.window="modal.open && closeModal()">
            <div class="upg-modal__bg" @click="closeModal()"></div>
            <div class="upg-modal__box" x-bind:class="modal.output">
                <button type="button" class="upg-modal__close" @click.prevent.stop="closeModal()" aria-label="Close"><span aria-hidden="true">&times;</span></button>

                {{-- step 0: pick 10 --}}
                <div x-show="!flow.state" data-upgrader="picker">
                    <h2 x-text="'Upgrade to ' + label(modal.output)"></h2>
                    <p class="upg-modal__lede" x-text="'Pick 10 ' + label(inputOf(modal.output)) + ' Flobits. They are burned with 20 ĐUST and you get 1 random ' + label(modal.output) + ' Flobit.'"></p>
                    <div class="upg-pick__tools">
                        <span class="upg-pick__count" x-bind:class="{ 'is-full': picked() == 10 }" x-text="picked() + ' / 10 selected'"></span>
                        <button type="button" class="v2-lnk" @click.prevent="autoPick()">Pick 10 for me</button>
                        <button type="button" class="v2-lnk" x-show="picked()" @click.prevent="modal.sel = {}">Clear</button>
                    </div>
                    <p class="upg-get" data-upgrader="can-get" x-bind:class="'is-' + canGet().kind"><span class="upg-get__label">What you can get</span> <span x-text="canGet().text"></span></p>
                    <ul class="upg-pick">
                        <template x-for="g in modal.groups" :key="g.templateId">
                            <li class="upg-pick__item" x-bind:class="{ 'is-on': (modal.sel[g.templateId] || 0) > 0, 'is-off': roomFor(g) == 0 && !(modal.sel[g.templateId] || 0) }">
                                <span class="upg-pick__img" x-bind:class="{ 'is-layer': g.category != 'background' }"><img x-bind:src="thumb(g.templateId, g.category)" alt="" width="72" height="72"></span>
                                <span class="upg-pick__txt">
                                    <strong x-text="g.name"></strong>
                                    <span x-text="slot(g.category) + ' · you have ' + g.ids.length"></span>
                                </span>
                                <span class="upg-step">
                                    <button type="button" @click.prevent="dec(g)" x-bind:disabled="!(modal.sel[g.templateId] || 0)" aria-label="One less">&minus;</button>
                                    <span x-text="modal.sel[g.templateId] || 0"></span>
                                    <button type="button" @click.prevent="inc(g)" x-bind:disabled="roomFor(g) == 0" aria-label="One more">+</button>
                                </span>
                            </li>
                        </template>
                    </ul>
                    <p class="upg-modal__note" x-show="modal.skipped" x-text="modal.skipped"></p>
                    <div class="upg-sum">
                        <p><span>Cost</span><strong>20 ĐUST + a small Flow network fee</strong></p>
                        <p><span>Your ĐUST</span><strong x-text="fmt(dustBalance())"></strong></p>
                        <p><span>You get</span><strong x-text="outcomeText()"></strong></p>
                    </div>
                    <button type="button" class="v2-btn upg-confirm" data-upgrader="confirm" x-bind:disabled="!canConfirm()" @click.prevent.stop="commit()"
                            x-text="picked() == 10 ? 'Commit 10 Flobits + 20 ĐUST' : 'Select ' + (10 - picked()) + ' more'"></button>
                    <p class="upg-modal__note">Step 1 of 2. Your wallet asks you to approve the commit; the reveal comes right after.</p>
                </div>

                {{-- steps 1-2 + result (same states as the collection page) --}}
                <div x-show="flow.state" x-cloak data-upgrader="steps">
                    <h2 x-text="stepTitle()"></h2>
                    <p class="upg-modal__lede" x-show="flow.state == 'committing'">Approve the commit in your wallet&hellip;</p>
                    <p class="upg-modal__lede" x-show="flow.state == 'revealing'">Your 10 Flobits and 20 ĐUST are committed. Revealing your new Flobit&hellip;</p>
                    <p x-show="(flow.state == 'revealing' || flow.state == 'ready') && flow.request" x-text="flow.request ? 'Upgrade #' + flow.request.requestId + ' (' + label(flow.request.inputRarity) + ' → ' + label(flow.request.outputRarity) + ')' : ''"></p>
                    <div class="upg-spin" x-show="flow.state == 'revealing' || flow.state == 'committing'"><span class="icon-upgrade"></span></div>
                    <p class="upg-modal__lede" x-show="flow.state == 'ready'">Your new Flobit is ready to be revealed. The result was fixed when you committed: revealing only shows it. You can also close this window and reveal it later from this page or your collection.</p>
                    <button type="button" class="v2-btn" data-upgrader="reveal" x-show="flow.state == 'ready'" @click.prevent.stop="reveal()">Reveal my Flobit</button>
                    <template x-if="flow.state == 'done' && flow.result">
                        <a class="upg-result" data-upgrader="result" x-bind:class="flow.result.rarity" x-bind:href="'/components/' + flow.result.id">
                            <span class="upg-card__img" x-bind:class="{ 'is-layer': flow.result.category != 'background' }" x-show="flow.result.templateId"><img x-bind:src="thumb(flow.result.templateId, flow.result.category)" alt=""></span>
                            <strong x-text="flow.result.name || ('Flobit #' + flow.result.id)"></strong>
                            <span x-text="label(flow.result.rarity) + ' · #' + flow.result.id"></span>
                        </a>
                    </template>
                    <p class="upg-modal__lede" x-show="flow.state == 'done'">It is waiting in your Inbox: claim it from your collection.</p>
                    <p class="upg-modal__lede" x-show="flow.state == 'refunded'">The Upgrader ran out of this rarity, so your 10 Flobits and 20 ĐUST went back to your Inbox.</p>
                    <div class="upg-modal__btns" x-show="flow.state == 'done' || flow.state == 'refunded' || flow.state == 'ready'">
                        <a class="v2-btn" x-show="flow.state != 'ready' && address()" x-bind:href="'/collection/' + address()">Go to my collection</a>
                        <button type="button" class="v2-btn v2-btn--ghost" @click.prevent.stop="closeModal()">Close</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
@if(\App\Support\SiteV2::active())
    @include('partials.v2.market-cart')
@endif
</x-guest-layout>
