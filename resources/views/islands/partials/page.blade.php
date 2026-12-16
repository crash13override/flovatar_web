{{-- Asteroid Island page markup, shared by the Flow host (islands/show: component islandPage, resources/js/app/islands.js)
     and the Solana site host (sol-islands/page: solIslandPage, resources/js/sol-island) — one component
     (resources/js/islands/page.mjs) with a chain adapter each. Chain-specific lines are column-0 @if($ispSol) blocks so the
     Flow output stays byte-identical. Vars: $id, $ispSol, $ispComponent, $ispDesignation; Flow: $fub, $fubBuilding;
     Solana: $fub (IslandFub summary or null). --}}<section class="isl isl-page isp" x-data="{{ $ispComponent }}({{ (int) $id }})" data-islands="island" data-island-id="{{ (int) $id }}"
         @keydown.escape.window="onEscape()" :class="{'isp-owner': isOwner, 'isp-has-changes': dirty, 'isp-sheet-open': sheetOpen}">
    <div class="container">
        <p class="isl-crumbs"><a href="/islands">Asteroid belt</a> › <span>{{ $ispDesignation }}</span></p>
@if($ispSol)
@include('sol-islands.partials.fub')
@else
        @if(!empty($fub))
            <div class="isl-panel isl-fub-link" data-islands="fub-link"><p>🏗️ This island hosts the FUB <b>{{ $fub->name }}</b> ({{ number_format($fub->minted) }} F.U.N.s minted). <a class="fub-btn" href="/fub/{{ $fub->flow_id }}">Visit the FUB</a></p></div>
        @elseif(\App\Support\Fub::enabled())
            {{-- committed, not yet published: its creator gets the FUB open here, ready to activate minting (the studio
                 opens /islands/{id}?fub=<draft>#fub right after Commit; Luca 2026-11-28). Client-side: the page is cacheable. --}}
            <div id="fub" x-data="fubIslandCreator({{ (int) $id }})" data-islands="fub-creator">
                @if(!empty($fubBuilding))
                    <div class="isl-panel isl-fub-link" data-islands="fub-building" x-show="!draft"><p>🏗️ A FUB is under construction on this island. Its builder opens here when the creator publishes it.</p></div>
                @endif
                <div class="isl-panel" x-show="needsVerify && !draft" x-cloak>
                    <p>🏗️ Your FUB is on this island. Verify your wallet once to open it here.</p>
                    <button class="fub-btn" @click="verifyWallet()" :disabled="verifying" x-text="verifying ? 'Check your wallet…' : 'Verify wallet (free signature)'"></button>
                </div>
                <template x-if="draft">
                    <div class="isl-panel fub-act" data-fub="island-activate">
                        <div class="fub-act-head">
                            <span class="fub-act-kicker">Your FUB on this island</span>
                            <h2 x-text="draft.name"></h2>
                            <span class="fub-badge" x-text="'FUB #' + draft.chainFubId"></span>
                        </div>
                        <div class="fub-act-body">
                            <div class="fub-act-preview"><img x-show="previewSrc()" :src="previewSrc()" :alt="draft.name"></div>
                            <div class="fub-act-side">
                                <ol class="fub-act-steps">
                                    <li class="done"><b>Committed</b><small>Vouchers burned, building placed on this island.</small></li>
                                    <li :class="pf && !pf.blockers.length ? 'done' : 'now'"><b>Items on chain</b>
                                        <small x-show="!pf">Checking…</small>
                                        <small x-show="pf && !pf.blockers.length" x-text="pf ? pf.items + ' items in ' + pf.layers.length + ' layers, all written.' : ''"></small>
                                        <template x-for="b in (pf ? pf.blockers : [])"><small class="isl-error" x-text="b"></small></template>
                                        <small class="muted" x-show="syncing">This page updates by itself.</small>
                                    </li>
                                    <li :class="ready ? 'now' : ''"><b>Activate minting</b><small>Opens your F.U.N. builder to everyone. Final: items, prices and supply rules can't change afterwards.</small></li>
                                </ol>
                                <details class="fub-act-terms"><summary>Creator terms</summary>@include('fub-v1.partials.terms')</details>
                                <label class="fub-act-accept"><input type="checkbox" x-model="acceptTerms" :disabled="!ready || !!busy" data-fub="terms"> I accept the creator terms. Activating is final.</label>
                                <p class="fub-perm" role="note" x-show="confirming" x-cloak><b>Last check.</b> Minting opens now and this FUB can never be edited again (you can still add items to free slots, pause, lower the royalty).</p>
                                <div class="fub-row">
                                    <button class="fub-btn" @click="activate()" :disabled="!ready || !acceptTerms || !!busy" data-fub="activate" x-text="busy || (confirming ? 'Confirm and sign' : 'Activate minting')"></button>
                                    <button class="fub-btn alt" x-show="confirming && !busy" @click="confirming = false">Cancel</button>
                                    <a class="isl-link" :href="'/fub/studio/' + draft.id">Keep editing in the studio</a>
                                </div>
                                <p class="isl-error" x-show="error" x-text="error" role="alert"></p>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        @endif
@endif

        <div class="isl-panel" x-show="status === 'loading'"><p>Loading the island…</p></div>
        <div class="isl-panel isl-error" x-show="status === 'missing'" x-cloak><p>This island isn't in the belt yet. If you just terraformed it, give the blockchain a minute and reload.</p></div>

        <div class="isp-grid" x-show="status === 'ready'" x-cloak>
            {{-- ================= scene ================= --}}
            <div class="isp-stage">
                <div class="isp-frame" x-ref="frame" :class="(island ? 'isl-r-' + island.rarity : '') + (zoom ? ' is-zoom' : '') + (needsLive ? ' is-live' : '') + ((drag || selected) ? ' is-targeting' : '')" data-islands="scene-frame">
                    <div class="isp-cam" :style="camStyle" :class="{on: zoomOn}">
                        <img class="isp-scene" :src="sceneSrc" :alt="island && (island.rawName || island.designation)" data-islands="scene" draggable="false">
                        {{-- residents the browser couldn't inline (cross-origin art) while previewing --}}
                        <template x-for="o in overlays" :key="o.slot"><img class="isp-overlay" :src="o.src" alt="" :style="pct(o.box)"></template>
                        <img class="isp-overlay isp-screen-overlay" x-show="screenOverlay" :src="screenOverlay" alt="" :style="pct(screenRect())">

                        {{-- premium slots at the art's anchors --}}
                        <template x-for="h in hotspots()" :key="h.chain">
                            <button type="button" class="isp-spot" :style="pct(h.box)" :data-drop="isOwner ? h.chain : null" :data-slot="h.slot"
                                    :class="{filled: !!h.r, empty: !h.r, invalid: h.r && !h.r.pending && !isValid(h.r), pending: slotChanged(h.chain), target: targetActive(h.chain), hover: dropHover === h.chain, picked: selected === 'slot:' + h.chain}"
                                    @click="clicked(() => hotspotClick(h))" @pointerdown="isOwner && h.r && dragStart($event, 'slot:' + h.chain)"
                                    :aria-label="h.slot + ': ' + (h.r ? nftName(h.r) : (isOwner ? 'free scene slot' : 'free'))"
                                    :tabindex="isOwner || h.r ? 0 : -1" :data-label="h.r ? nftName(h.r) : h.slot">
                                <span class="isp-spot-tag" x-text="h.slot"></span>
                                <span class="isp-spot-name" x-show="h.r" x-text="h.r ? nftName(h.r) : ''"></span>
                                <span class="isp-spot-x" x-show="isOwner && h.r" role="button" aria-label="Remove" @click.stop="removeFrom(h.chain)" @pointerdown.stop>×</span>
                            </button>
                        </template>

                        {{-- the display: click = zoom into the screen; owner drop target for standard residents --}}
                        <button type="button" class="isp-screen" x-show="screenRect()" :style="pct(screenRect())" data-drop="display"
                                :class="{target: targetActive('display'), hover: dropHover === 'display'}" @click="clicked(() => displayClick())"
                                :aria-label="carousel.length ? 'Open the display: ' + carousel.length + ' NFT' + (carousel.length === 1 ? '' : 's') : 'The display (no NFTs yet)'" data-islands="display">
                            <span class="isp-screen-hint" x-text="(drag || selected) && isOwner ? 'Drop on the display' : (carousel.length ? '▶ ' + carousel.length : '')"></span>
                        </button>
                    </div>

                    {{-- zoomed display: carousel of the standard residents, over the screen --}}
                    <div class="isp-zoom" x-show="zoom" x-transition.opacity.duration.300ms x-cloak role="dialog" aria-modal="true" aria-label="The island's display" x-ref="zoomPanel" @keydown="zoomKey($event)" data-islands="zoom">
                        <div class="isp-zoom-screen" :style="zoomBox">
                            <template x-if="carousel.length">
                                <div class="isp-zoom-track" x-ref="track" :style="'transform:translateX(' + (-100 * zoomIdx) + '%)'" @pointerdown="zoomSwipeStart($event)" @pointerup="zoomSwipeEnd($event)" @pointercancel="zoomSwipe = null" data-islands="zoom-track">
                                    <template x-for="(r, i) in carousel" :key="r.chainSlot">
                                        <figure class="isp-zoom-item" :aria-label="(i + 1) + ' of ' + carousel.length" :aria-hidden="i === zoomIdx ? 'false' : 'true'" :inert="i !== zoomIdx" :data-slot="r.slot">
                                            <span class="isp-zoom-img"><img :src="thumb(r)" :alt="nftName(r)" :loading="i < 2 ? 'eager' : 'lazy'" x-show="thumb(r)"></span>
                                            {{-- the picture only (Luca 16 Dec); the "i" button shows the details over it --}}
                                            <figcaption class="isp-zoom-info" x-show="zoomInfo" x-transition.opacity.duration.150ms :id="'isp-zoom-info-' + i"><b x-text="nftName(r)"></b><small x-text="typeLabel(r.type) + ' #' + r.id"></small>
                                                <a :href="nftLink(r)" class="isp-zoom-link">View</a></figcaption>
                                        </figure>
                                    </template>
                                </div>
                            </template>
                            <button type="button" class="isp-zoom-i" x-show="carousel.length" :class="{on: zoomInfo}" @click="zoomInfo = !zoomInfo" :aria-pressed="zoomInfo ? 'true' : 'false'"
                                    :aria-controls="'isp-zoom-info-' + zoomIdx" aria-label="About this NFT" title="About this NFT" data-islands="zoom-info">i</button>
                            <p class="isp-zoom-empty" x-show="!carousel.length">Nothing on the display yet.<span x-show="isOwner"> Drag NFTs from your collection onto it.</span></p>
                        </div>
                        <div class="isp-zoom-bar">
                            <button type="button" class="isp-zoom-nav" @click="zoomGo(zoomIdx - 1)" :disabled="carousel.length < 2" aria-label="Previous NFT">‹</button>
                            <span class="isp-zoom-count" x-show="carousel.length" x-text="(zoomIdx + 1) + ' / ' + carousel.length" aria-live="polite"></span>
                            <button type="button" class="isp-zoom-nav" @click="zoomGo(zoomIdx + 1)" :disabled="carousel.length < 2" aria-label="Next NFT">›</button>
                            <button type="button" class="isp-zoom-close" x-ref="zoomClose" @click="closeZoom()" data-islands="zoom-close">Close</button>
                        </div>
                    </div>
                    <span class="isp-live-badge" x-show="needsLive && !zoom" x-text="liveBusy ? 'Preview…' : 'Preview'"></span>
                </div>
                <p class="isp-hint" x-show="!zoom">
                    <span x-show="isOwner && selected">Now tap a glowing slot or the display. <button type="button" class="isl-link" @click="selected = null">cancel</button></span>
                    <span x-show="isOwner && !selected">Drag an NFT from your collection onto a scene slot or onto the display, or tap it and then a slot.</span>
                    <span x-show="!isOwner && hasDisplay">Tap the display to browse the NFTs on it.</span>
                </p>
            </div>

            {{-- ================= details + owner tools + collection ================= --}}
            <div class="isp-side">
                <div class="isp-card isp-details">
                    <span class="isl-designation" x-text="island && island.designation"></span>
                    <h1 x-text="island && (island.rawName || 'Unnamed island')" data-islands="name"></h1>
                    <p class="isl-desc" x-text="island && island.description" x-show="island && island.description"></p>
                    <div class="isp-chips">
                        <span class="isl-chip" :class="island ? 'isl-r-' + island.rarity : ''" x-text="island && island.rarity"></span>
                        <span x-show="island && island.fused" x-text="island && ('fused from 5 ' + island.deedRarity + ' TerraKits')"></span>
                        <span x-text="island && (island.residents + ' / ' + island.capacity + ' residents')"></span>
@if($ispSol)
                        <span>Owner <a class="mono" :href="island && ownerLink()" x-text="island && short(island.owner)"></a> <b x-show="isOwner" x-cloak>(you)</b></span>
@else
                        <span>Owner <a class="mono" :href="island && '/collection/' + island.owner" x-text="island && short(island.owner)"></a></span>
@endif
                    </div>
                    <dl class="isl-summary">
                        <template x-for="(tname, lname) in (island ? island.layerNames : {})" :key="lname"><div><dt x-text="lname === 'fx' ? 'effects' : lname"></dt><dd x-text="tname"></dd></div></template>
                        <div x-show="island && island.tint"><dt>Tint</dt><dd><span class="isl-swatch" :style="island && ('background:' + island.tint)"></span></dd></div>
                        <div x-show="island && island.terraformedAt"><dt>Terraformed</dt><dd x-text="island && island.terraformedAt && new Date(island.terraformedAt).toLocaleDateString()"></dd></div>
                    </dl>
                    <p class="isl-downloads" x-show="island && island.png"><a :href="island && island.png" target="_blank" rel="noopener">PNG</a> · <a :href="island && island.full" target="_blank" rel="noopener">SVG</a></p>
                    <div class="isl-panel isl-new" x-show="isNew" x-cloak><p><b>Welcome to your island!</b> <span x-text="island && island.rawName ? 'Move' : 'Name it and move'">Name it and move</span> your NFTs in: drag them from your collection below onto the scene or the display.</p></div>

                    <div class="isp-tools" x-show="isOwner" x-cloak data-islands="owner">
                        {{-- one "Change …" per layer the contract lists as mutable (API settableLayers ⊂ config mutableLayers) --}}
                        <template x-for="l in changeLayers" :key="l">
                            <button type="button" class="isp-btn" @click="openLayer(l)" :disabled="busy" :data-islands="'change-' + l" x-text="'Change ' + layerNoun(l)"></button>
                        </template>
                        <button type="button" class="isp-btn isp-btn-hl" x-show="canChooseDisplay" @click="openLayer('display')" :disabled="busy" data-islands="choose-display">Choose display <small>(one time)</small></button>
@if($ispSol)
                        <button type="button" class="isp-btn" @click="editing = !editing" data-islands="edit-name">Name</button>
@if(empty($fub) && !empty($fubHere))
                        {{-- no FUB on this island: the owner builds one in the FUB studio, this island preselected at Commit --}}
                        <a class="isp-btn isp-btn-cta" :href="'/builder/fub?island=' + (island ? island.asset : '')" title="Build a FUB on this island" data-islands="add-fub">Add FUB</a>
@endif
@else
                        <button type="button" class="isp-btn" @click="editing = !editing" data-islands="edit-name">Name &amp; story</button>
@endif
                        @if(! $ispSol && \App\Support\Fub::enabled() && empty($fub) && empty($fubBuilding))
                            {{-- Luca 2026-12-01: owner CTA to the FUB; the studio preselects this island at Commit (one FUB per island) --}}
                            <a class="isp-btn isp-btn-cta" href="/fub?island={{ (int) $id }}" data-islands="add-fub">Add FUB</a>
                        @endif
                    </div>
@if(! $ispSol)
                    <div class="isl-panel isl-warn" x-show="isOwner && dapper()" x-cloak><p>Dapper Wallet can't sign island transactions.</p></div>
@endif
                    <p class="isl-notice" :class="'isl-n-' + noticeKind" x-show="notice" x-text="notice" aria-live="polite" data-islands="notice"></p>

                    {{-- layer picker: Change sky / Change effect / … / one-time Choose display, with a live preview in the scene --}}
                    <div class="isp-layer" x-show="layerPick" x-cloak x-ref="layerPanel" data-islands="layer-picker">
                        <template x-if="layerPick">
                            <div>
                                <h3 x-text="pickTitle(layerPick)"></h3>
                                <p class="isp-layer-note" x-show="!layerPick.oneTime">You can change the <span x-text="layerNoun(layerPick.layer)"></span> any time. One transaction, free (network fee only).</p>
                                <p class="isp-layer-note isp-layer-warn" x-show="layerPick.oneTime">The display shows your other NFTs: every NFT you place on its display slots plays on this screen. You can choose it <b>once</b>; after that it is fixed.</p>
                                <ul class="isp-layer-grid">
                                    <template x-if="layerRemovable(layerPick.layer)">
                                        <li><button type="button" class="isp-opt" :class="{selected: !layerPick.choice, current: !layerPick.original}" @click="chooseLayer(null)" :aria-pressed="!layerPick.choice" data-template="none">
                                            <span class="isp-opt-art" :class="{'isp-opt-none': !pickThumbs.none}"><img :src="pickThumbs.none" alt="" x-show="pickThumbs.none"></span>
                                            <span x-text="'No ' + layerNoun(layerPick.layer)"></span><small x-show="!layerPick.original">current</small></button></li>
                                    </template>
                                    <template x-for="t in layerOptionsOf(layerPick.layer)" :key="t.id">
                                        <li><button type="button" class="isp-opt" :class="{selected: layerPick.choice === t.id, current: layerPick.original === t.id}" @click="chooseLayer(t.id)" :aria-pressed="layerPick.choice === t.id" :data-template="t.id">
                                            <span class="isp-opt-art"><img :src="pickThumbs[t.id]" alt="" x-show="pickThumbs[t.id]"></span>
                                            <span x-text="t.name"></span><small x-show="layerPick.original === t.id">current</small></button></li>
                                    </template>
                                </ul>
                                <div class="isp-layer-bar">
                                    <button type="button" class="isp-btn" @click="cancelLayer()" :disabled="busy">Cancel</button>
                                    <button type="button" class="isp-btn isp-btn-cta" @click="applyLayer()" :disabled="busy || layerPick.choice === layerPick.original || dirty" data-islands="apply-layer"
                                            x-text="applyLabel(layerPick)"></button>
                                </div>
                                <p class="muted" x-show="dirty">Save or discard your resident changes first.</p>
                            </div>
                        </template>
                    </div>

                    <template x-if="isOwner && editing">
                        <form class="isl-form" @submit.prevent="saveText()">
                            <label>Name <small x-text="nameInput.length + '/' + maxName"></small><input type="text" x-model="nameInput" :maxlength="maxName" data-islands="name-input"></label>
                            <p class="isl-error" x-show="nameError" x-text="nameError"></p>
@if(! $ispSol)
                            <label>Description <small x-text="descInput.length + '/' + maxDesc"></small><textarea x-model="descInput" :maxlength="maxDesc" rows="4"></textarea></label>
@endif
                            <div class="isl-bar"><button type="button" class="isp-btn" @click="editing = false">Cancel</button>
                                <button type="submit" class="isp-btn isp-btn-cta" :disabled="busy || !!nameError" data-islands="save-name">Save (sign)</button></div>
                        </form>
                    </template>
                </div>

                {{-- the owner's collection: desktop = a box under the details; phones = a bottom sheet --}}
                <div class="isp-card isp-collection" x-show="isOwner" x-cloak data-drop="remove" data-islands="collection">
                    <button type="button" class="isp-sheet-handle" @click="sheetOpen = !sheetOpen" :aria-expanded="sheetOpen">
                        <span x-text="selected ? 'Tap a glowing slot or the display' : 'Your collection'"></span><i aria-hidden="true" x-text="sheetOpen ? '▾' : '▴'"></i>
                    </button>
                    <div class="isp-col-head">
                        <h2>Your collection</h2>
                        <p class="isp-free"><span x-text="freeCounts().premium + ' free scene slot' + (freeCounts().premium === 1 ? '' : 's')"></span> · <span x-text="freeCounts().standard + ' free on the display'"></span></p>
                    </div>
                    <div class="isp-tabs" role="tablist">
                        <button type="button" role="tab" :aria-selected="colTab === 'family'" :class="{active: colTab === 'family'}" @click="colTab = 'family'" data-islands="tab-family">Flovatar family <small x-text="walletNfts ? familyNfts.length : ''"></small></button>
                        <button type="button" role="tab" :aria-selected="colTab === 'all'" :class="{active: colTab === 'all'}" @click="colTab = 'all'" data-islands="tab-all">All NFTs <small x-text="walletNfts ? walletNfts.length : ''"></small></button>
                    </div>
@if($ispSol)
                    <p class="isp-col-help" x-text="colTab === 'family' ? (hasDisplay ? 'Flovatars live in the scene (or on the display).' : 'Flovatars live in the scene.') : (hasDisplay ? 'Any NFT of this account can go on the display.' : 'Any NFT of this account can go in the Other NFTs list.')"></p>
@else
                    <p class="isp-col-help" x-text="colTab === 'family' ? (hasDisplay ? 'Flovatars, Sportvatars, Psyche Likees and Flobots live in the scene (or on the display).' : 'Flovatars, Sportvatars, Psyche Likees and Flobots live in the scene.') : (hasDisplay ? 'Any NFT can go on the display.' : 'Any NFT can go in the Other NFTs list.')"></p>
@endif
                    <input type="search" class="isp-search" placeholder="Search name, collection or #id" x-model.debounce.150ms="colQuery" aria-label="Search your NFTs" data-islands="col-search">
                    <p x-show="walletStatus === 'loading'">Reading the NFTs in your wallet…</p>
                    <p x-show="walletStatus === 'error'" class="isl-error">We couldn't read your wallet's NFTs. <button type="button" class="isl-link" @click="loadWalletNfts()">Try again</button></p>
                    <p x-show="walletStatus === 'done' && !colItems.length" class="muted">Nothing here<span x-show="colQuery"> for that search</span>.</p>
                    <ul class="isp-col-grid" data-islands="col-grid">
                        <template x-for="n in colItems" :key="nftKey(n)">
                            <li><button type="button" class="isp-nft" :class="{selected: selected === nftKey(n), placed: !!placedAt(n), family: isPremiumType(n.type), blocked: !!blockedWhy(n)}"
                                        @click="clicked(() => selectNft(n))" @pointerdown="dragStart($event, nftKey(n))" @contextmenu.prevent" :data-nft="nftKey(n)" :data-label="n.name || (typeLabel(n.type) + ' #' + n.id)"
                                        :aria-pressed="selected === nftKey(n)" :aria-disabled="blockedWhy(n) ? 'true' : null" :title="(n.name || typeLabel(n.type) + ' #' + n.id) + (placedAt(n) ? ' (on the island: ' + placedAt(n) + ')' : '') + (blockedWhy(n) ? ' \u2014 ' + blockedWhy(n) : '')">
                                <span class="isp-nft-img" x-data="{broken: false}"><img :src="nftThumb(n)" alt="" loading="lazy" draggable="false" x-show="nftThumb(n) && !broken" x-on:error="broken = true"><i class="isp-nft-ph" aria-hidden="true" x-show="broken || !nftThumb(n)" x-text="(n.label || n.name || typeLabel(n.type) || '?').slice(0, 1)"></i></span>
                                <span class="isp-nft-name" x-text="n.name || (typeLabel(n.type) + ' #' + n.id)"></span>
                                <span class="isp-nft-at" x-show="placedAt(n)" x-text="placedAt(n)"></span>
                                <span class="isp-nft-why" x-show="blockedWhy(n)">Can’t be placed</span>
                            </button></li>
                        </template>
                    </ul>
                    <template x-for="t in walletNotes" :key="t">
                        <p class="isp-col-note muted" x-text="t" data-islands="col-note"></p>
                    </template>
                </div>
                {{-- residents: read-only for visitors; the owner edits them here and in the scene (pending until Save) --}}
                <div class="isp-card isp-residents" data-islands="residents">
                    <h2>Residents</h2>
                    <h3>In the scene <small x-text="premiumSlots.filter((s) => isOwner ? plan[s.chain] : residentAt(s.chain)).length + ' / ' + premiumSlots.length"></small></h3>
                    <ul class="isp-rlist">
                        <template x-for="s in premiumSlots" :key="s.chain">
                            <li :class="{empty: !(isOwner ? planned(s.chain) : residentAt(s.chain)), pending: isOwner && slotChanged(s.chain)}" :data-slot="s.slot" x-show="isOwner || residentAt(s.chain)">
                                <b class="isp-rslot" x-text="s.slot"></b>
                                <template x-for="r in [isOwner ? planned(s.chain) : residentAt(s.chain)].filter(Boolean)" :key="r.type + r.id">
                                    <span class="isp-rnft" :class="{invalid: !r.pending && !isValid(r)}">
                                        <img :src="thumb(r) || null" alt="" loading="lazy" x-on:error="$el.style.visibility = 'hidden'"><a :href="nftLink(r)" x-text="nftName(r)"></a>
                                        <small class="isl-slot-why" x-show="!r.pending && !isValid(r)" x-text="reasonText(r)"></small>
                                        <button type="button" class="isp-x" x-show="isOwner" @click="removeFrom(s.chain)" :aria-label="'Remove from ' + s.slot">×</button>
                                    </span>
                                </template>
                                <span class="muted" x-show="!(isOwner ? planned(s.chain) : residentAt(s.chain))">free</span>
                            </li>
                        </template>
                    </ul>
                    <div class="isp-dzone" :data-drop="isOwner ? 'display' : null" :class="{target: isOwner && !!(drag || selected) && targetActive('display'), hover: dropHover === 'display'}">
                        <h3><span x-text="hasDisplay ? 'On the display' : 'Other NFTs'"></span> <small x-text="displayList(isOwner).length + ' / ' + standardSlots.length"></small>
                            <button type="button" class="isl-link" x-show="hasDisplay && carousel.length" @click="openZoom()">open</button></h3>
                        {{-- islands minted before the display layer (and no display migration): plain list, no screen, no zoom --}}
                        <p class="muted" x-show="!hasDisplay && !(island && island.canChooseDisplay)" data-islands="no-display">This island has no display: these NFTs are listed here, not shown in the scene.</p>
                        <p class="muted" x-show="!hasDisplay && island && island.canChooseDisplay">No display yet<span x-show="isOwner">: choose one above (one time)</span>. NFTs placed here show once it has one.</p>
                        <ol class="isp-rlist isp-dlist" data-islands="display-list">
                            <template x-for="(r, i) in displayList(isOwner)" :key="r.chainSlot">
                                <li :class="{pending: isOwner && slotChanged(r.chainSlot)}" :data-slot="r.slot">
                                    <span class="isp-rnft" :class="{invalid: !r.pending && !isValid(r)}">
                                        <img :src="thumb(r) || null" alt="" loading="lazy" x-on:error="$el.style.visibility = 'hidden'"><a :href="nftLink(r)" x-text="nftName(r)"></a>
                                        <small class="isp-onscreen" x-show="i === 0 && hasDisplay">on screen</small>
                                        <small class="isl-slot-why" x-show="!r.pending && !isValid(r)" x-text="reasonText(r)"></small>
                                        <button type="button" class="isl-link" x-show="isOwner && i > 0" @click="showFirst(r.chainSlot)">show first</button>
                                        <button type="button" class="isp-x" x-show="isOwner" @click="removeFrom(r.chainSlot)" :aria-label="'Remove ' + nftName(r) + ' from the display'">×</button>
                                    </span>
                                </li>
                            </template>
                        </ol>
                        <button type="button" class="isp-btn isp-btn-sm" x-show="isOwner && selected && targetActive('display')" @click="place(selected, 'display')" data-islands="to-display">Put it on the display</button>
                    </div>
                    <p class="muted" x-show="!displayList(isOwner).length" x-text="hasDisplay ? 'Nothing on the display yet.' : 'No other NFTs yet.'"></p>
                    <button type="button" class="isl-link" x-show="isOwner && invalidCount" @click="clearInvalidPlan()" x-text="'Remove ' + invalidCount + ' moved-out'"></button>
                </div>

            </div>
        </div>
    </div>

    {{-- pending changes: one Save = one wallet approval --}}
    <div class="isp-pending" x-show="isOwner && dirty" x-cloak x-transition data-islands="pending-bar">
        <span><b x-text="changeCount"></b> <span x-text="changeCount === 1 ? 'change' : 'changes'"></span> not saved yet
            <small x-show="ops.sets.length > 25" x-text="'(' + Math.ceil(ops.sets.length / 25) + ' approvals: max 25 NFTs per transaction)'"></small></span>
        <button type="button" class="isp-btn" @click="discard()" :disabled="busy" data-islands="discard">Discard</button>
        <button type="button" class="isp-btn isp-btn-cta" @click="save()" :disabled="busy" data-islands="save" x-text="busy ? 'Saving…' : 'Save (one approval)'"></button>
    </div>

    {{-- drag ghost --}}
    <div class="isp-ghost" x-show="drag" x-cloak :style="drag ? 'transform:translate(' + (drag.x - 34) + 'px,' + (drag.y - 34) + 'px)' : ''" aria-hidden="true">
        <img :src="drag && drag.img" alt="" x-show="drag && drag.img"><span x-text="drag && drag.label"></span>
    </div>
</section>
