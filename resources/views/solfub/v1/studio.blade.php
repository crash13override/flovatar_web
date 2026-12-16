<x-guest-layout>
@include('solfub.v1.partials.head')
{{-- /builder/fub[/{draft}] on the Solana host: the testnet FUB v1 studio (resources/views/fub-v1/studio.blade.php, same
     markup and classes: .fub-shell builder layout, options LEFT, big preview RIGHT, Desiglicious 3000 vending machine)
     wired to the FUB program on Solana (solfubFubStudio, resources/js/solfub/index.js + machine.mjs).
     Draft -> Commit (the creator burns vouchers and binds an island) -> the operator writes the draft to the chain ->
     Publish (the creator signs the manifest rebuilt from the program's events + the terms hash) -> Manage.
     All state is loaded in the browser for the signed-in wallet; user art only via <img>. --}}
<section class="isl fub flovatar-builder fub-shell sf" :class="{'is-assistant': tab === 'assistant'}" x-data="solfubFubStudio({{ (int) $draftId }})" data-fub="studio" data-solfub="studio">
    @include('solfub.partials.demo')
    <div class="flovatar-builder_bg"></div>
    <div class="flovatar-builder_frame">
        <div class="flovatar-builder_content">

            {{-- ======== before a draft is open: one centred panel (connect, verify, loading) ======== --}}
            <div class="fub-shell_gate" x-show="!d && !(wallet && !needsVerify && !id)">
                <div class="widget-frame"><div class="widget-content">
                    <p class="isl-crumbs"><a href="/fub">FUB</a> › <span>Studio</span></p>
                    <div x-show="!wallet"><p>Connect your Solana wallet to open your studio.</p><button class="fub-btn" @click="connect()" data-fub="connect">Connect wallet</button></div>
                    <div x-show="needsVerify" x-cloak data-fub="verify"><p x-text="'Connected: ' + (wallet ? short(wallet.address) : '') + '. Verify it once with a free signature (no transaction).'"></p><button class="fub-btn" @click="verifyWallet()" :disabled="verifying" x-text="verifying ? 'Check your wallet…' : 'Verify wallet (free signature)'"></button></div>
                    <p x-show="wallet && loading">Loading your draft…</p>
                    <p class="isl-notice isl-error" x-show="error" x-text="error" x-cloak data-fub="error" role="alert"></p>
                </div></div>
            </div>

            {{-- ======== studio home (Luca 16 Dec): the builder layout. LEFT = your drafts / your live FUBs (one section each),
                 RIGHT = the form to start a new FUB (wallet: vouchers + free islands) ======== --}}
            <template x-if="!d && wallet && !needsVerify && !id">
            <div class="fub-shell_wrap fub-home" data-fub="home">
                <div class="fub-shell_options">
                    <div class="fub-shell_info">
                        <div class="widget-frame"><div class="widget-content">
                            <div class="fub-info-head">
                                <p class="isl-crumbs"><a href="/fub">FUB</a> › <span>Studio</span></p>
                                <h1>Your FUB studio</h1>
                                <p class="fub-info-state"><span class="fub-badge" x-text="myDrafts.length + (myDrafts.length === 1 ? ' draft' : ' drafts')"></span><span class="fub-badge sync" x-text="myFubs.length + ' live'"></span></p>
                            </div>
                            <div class="fub-info-text" data-fub="wallet">
                                <p x-show="assetsLoading">Reading your vouchers and islands on Solana…</p>
                                <p class="isl-error" x-show="assetsError" x-text="assetsError"></p>
                                <p x-show="assets"><b x-text="voucherCount"></b> FUB voucher(s) <template x-for="c in voucherChips()" :key="c.r"><span class="isl-chip" :class="'isl-r-' + c.r" x-text="c.r + ' ' + c.n"></span></template></p>
                                <p x-show="assets"><b x-text="freeIslands.length"></b> island(s) free for a FUB building</p>
                            </div>
                        </div></div>
                        <span class="connector"></span>
                    </div>
                    <div class="fub-shell_panel">
                        <div class="widget-frame">
                            <div class="fub-shell_tabs" role="tablist" aria-label="Your FUBs">
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: homeTabNow === 'drafts'}" :aria-selected="homeTabNow === 'drafts'" @click="homeTab = 'drafts'" data-fub="home-tab-drafts"><span class="inner" x-text="'Drafts (' + myDrafts.length + ')'">Drafts</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: homeTabNow === 'live'}" :aria-selected="homeTabNow === 'live'" @click="homeTab = 'live'" data-fub="home-tab-live"><span class="inner" x-text="'Live FUBs (' + myFubs.length + ')'">Live FUBs</span></button>
                            </div>
                            <div class="widget-content scrollable-frame">
                                <div class="scroll-y" tabindex="-1">
                                    <div class="fub-home-list" role="tabpanel">
                                        <template x-for="x in homeList" :key="homeTabNow + x.id">
                                            <a class="fub-home-card" :href="draftHref(x)" :data-fub="homeTabNow === 'live' ? 'fub-card' : 'draft-card'">
                                                <span class="fub-home-thumb"><img x-show="draftCover(x)" :src="draftCover(x)" alt="" loading="lazy"><i x-show="!draftCover(x)" aria-hidden="true" x-text="(x.name || '?').slice(0, 1)"></i></span>
                                                <span class="fub-home-t"><b x-text="x.name"></b><small x-text="draftMeta(x)"></small></span>
                                                <span class="fub-home-go" aria-hidden="true" x-text="homeTabNow === 'live' ? 'View' : 'Open'"></span>
                                            </a>
                                        </template>
                                        <p class="fub-home-empty" x-show="!homeList.length" x-text="homeTabNow === 'live' ? 'No live FUBs yet. Publish a draft and it shows up here.' : 'No drafts yet. Start your first FUB on the right.'"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span class="connector"></span>
                    </div>
                </div>

                <div class="fub-shell_new">
                    <div class="widget-frame"><div class="widget-content">
                        <div class="fub-new" data-fub="new-form">
                            <p class="isl-eyebrow">Flovatar Universe Builder</p>
                            <h2>Build your own F.U.N. collection</h2>
                            <p>Turn your art into an on-chain builder. Upload your layers, set your prices, publish on your Asteroid Island, and collectors mint their own F.U.N.s in ĐUST. You keep 95% of every sale.</p>
                            <ol class="fub-new-steps">
                                <li><b>Draft</b> your layers and items, free and private.</li>
                                <li><b>Commit</b> with a FUB voucher and one of your islands.</li>
                                <li><b>Publish</b> and collectors start minting.</li>
                            </ol>
                            <label class="fub-new-label" for="fub-new-name">Name your FUB</label>
                            <div class="fub-row">
                                <input id="fub-new-name" type="text" maxlength="40" placeholder="e.g. Orbit Pets" x-model="newName" @keydown.enter="createDraft()" class="fub-input fub-name" data-fub="new-name">
                                <button class="fub-btn" @click="createDraft()" :disabled="creating || !!busy" data-fub="new-draft">Start a new FUB</button>
                            </div>
                            <p class="muted" x-show="assets && !freeIslands.length">You can draft now; to commit you need an Asteroid Island without a FUB. <a href="/islands/terraform">Terraform one</a>.</p>
                            <p class="muted" x-show="assets && !voucherCount">Committing also needs a FUB voucher (from a TerraKit).</p>
                        </div>
                    </div></div>
                </div>
            </div>
            </template>

            <template x-if="d">
            <div class="fub-shell_wrap">
                {{-- ================= LEFT: options ================= --}}
                <div class="fub-shell_options">
                    {{-- info box (the builder's info panel): draft, state, budget --}}
                    <div class="fub-shell_info">
                        <div class="widget-frame"><div class="widget-content">
                            <div class="fub-info-head">
                                <p class="isl-crumbs"><a :href="studioHref(0)">FUB</a> › <span>Studio</span></p>
                                <h1 x-text="d.name"></h1>
                                <p class="fub-info-state">
                                    <span class="fub-badge" x-text="d.status" data-solfub="status"></span>
                                    <span class="fub-badge" x-show="d.chainId" x-text="'FUB #' + d.chainId"></span>
                                    <span class="fub-badge sync" x-show="committed" x-text="syncLabel" data-fub="sync-state"></span>
                                    <span class="fub-badge" x-show="committed && d.island" x-text="'Island ' + short(d.island)" title="Your FUB building's island (chosen at commit, permanent)" data-fub="bound-island-badge"></span>
                                    <span class="fub-badge" x-text="budget.tier + ' tier'"></span>
                                </p>
                            </div>
                            <div class="fub-info-meters">
                                <div class="fub-meter" :class="{warn: budget.used >= budget.slots}"><span x-text="'Item slots ' + budget.used + ' / ' + budget.slots"></span><div class="bar"><i :style="'width:' + pct(budget.used, budget.slots) + '%'"></i></div></div>
                                <div class="fub-meter" :class="{warn: budget.layers > budget.maxLayers}"><span x-text="'Layers ' + budget.layers + ' / ' + budget.maxLayers"></span><div class="bar"><i :style="'width:' + pct(budget.layers, budget.maxLayers) + '%'"></i></div></div>
                                <div class="fub-meter" :class="{warn: budget.heaviest > budget.composedCap}" title="The heaviest F.U.N. your items can compose, against the size limit of one F.U.N."><span x-text="'Heaviest ' + fmtBytes(budget.heaviest) + ' / ' + fmtBytes(budget.composedCap)"></span><div class="bar"><i :style="'width:' + pct(budget.heaviest, budget.composedCap) + '%'"></i></div></div>
                                <div class="fub-meter"><span x-text="'Large items ' + budget.largeItems + ' / ' + budget.largeCap"></span><div class="bar"><i :style="'width:' + pct(budget.largeItems, budget.largeCap) + '%'"></i></div></div>
                            </div>
                        </div></div>
                        <span class="connector"></span>
                    </div>

                    {{-- options panel: section buttons + one scrollable area --}}
                    <div class="fub-shell_panel">
                        <div class="widget-frame">
                            <div class="fub-shell_tabs" role="tablist" aria-label="Studio sections">
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: tab === 'layers'}" :aria-selected="tab === 'layers'" @click="tab = 'layers'"><span class="inner">Layers</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: tab === 'settings'}" :aria-selected="tab === 'settings'" @click="tab = 'settings'" x-show="!published"><span class="inner">Settings</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: tab === 'commit'}" :aria-selected="tab === 'commit'" @click="openCommit()" x-show="!committed" data-fub="tab-commit"><span class="inner">Commit</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: tab === 'publish'}" :aria-selected="tab === 'publish'" @click="preflight()" x-show="committed && !published" data-fub="tab-publish"><span class="inner">Publish</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-gray" :class="{active: tab === 'manage'}" :aria-selected="tab === 'manage'" @click="tab = 'manage'" x-show="published" data-fub="tab-manage"><span class="inner">Manage</span></button>
                                <button type="button" role="tab" class="btn btn-sm btn-lilac fub-tab-assistant" :class="{active: tab === 'assistant'}" :aria-selected="tab === 'assistant'" @click="openAssistant()" x-show="hasAssistant" data-fub="tab-assistant" :aria-label="assistantName" :title="assistantName"><span class="inner"><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M5 9h14l-1.7 17a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8L5 9z" fill="#EF2AC1" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 9h18" stroke="#000" stroke-width="3" stroke-linecap="round"/><path d="M14 9l2.5-7H21" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="fub-tab-name" x-text="assistantName"></span></span></button>
                            </div>
                            <p class="isl-notice isl-error" x-show="error" x-text="error" x-cloak data-fub="error" role="alert"></p>
                            <p class="isl-notice isl-error" x-show="d.syncState === 'error'" x-cloak><span x-text="d.syncError"></span> <button class="isl-link" @click="resync()">Retry</button></p>
                            <p class="isl-notice isl-n-ok" x-show="notice" x-cloak role="status" data-fub="notice"><span x-text="notice"></span> <a class="isl-link" x-show="explorerTx(lastSig)" :href="explorerTx(lastSig)" target="_blank" rel="noopener">View on Solana Explorer</a> <button class="isl-link" @click="notice = ''" aria-label="Dismiss this message">Dismiss</button></p>

                            <div class="widget-content scrollable-frame" :class="{'fub-noscroll': tab === 'assistant'}">
                                <div class="scroll-y" tabindex="-1">

                                    {{-- layers & items --}}
                                    <div x-show="tab === 'layers'" role="tabpanel">
                                        <template x-for="(l, li) in d.layers" :key="l.key">
                                            <div class="fub-layerbox">
                                                <div class="fub-layer">
                                                    <b class="grow" x-text="(li + 1) + '. ' + l.name"></b>
                                                    <span class="fub-badge" x-text="l.required ? 'required' : 'optional'"></span>
                                                    <template x-if="!published">
                                                        <span class="fub-layer-tools">
                                                            <button class="isl-link" @click="moveLayer(li, -1)" title="Move toward the back (drawn earlier)" aria-label="Move layer toward the back">↑</button>
                                                            <button class="isl-link" @click="moveLayer(li, 1)" title="Move toward the front (drawn later)" aria-label="Move layer toward the front">↓</button>
                                                            <button class="isl-link" @click="renameLayer(l)">Rename</button>
                                                            <button class="isl-link" @click="toggleRequired(l)" x-text="l.required ? 'Make optional' : 'Make required'"></button>
                                                            <button class="isl-link" @click="deleteLayer(l)">Delete</button>
                                                        </span>
                                                    </template>
                                                </div>
                                                <div class="fub-items">
                                                    <template x-for="it in itemsOf(l.key)" :key="it.id">
                                                        <div class="fub-item" :class="{on: picks[l.key] === it.id}" @click="pick(l, it)" data-fub="studio-item">
                                                            <div class="fub-thumb"><img :src="draftItemImg(it)" :alt="it.name" loading="lazy"><div class="fub-item-acts" x-show="!it.live"><button type="button" class="fub-ibtn" title="Edit" aria-label="Edit item" @click.stop="openItem(it)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg></button><button type="button" class="fub-ibtn danger" title="Delete" aria-label="Delete item" @click.stop="deleteItem(it)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg></button></div></div>
                                                            <b x-text="it.name"></b>
                                                            <small x-text="fmtDust(it.price) + ' · ' + fmtBytes(it.size) + (it.maxMint ? ' · max ' + it.maxMint : '') + (it.curveBps > 0 ? ' · curve' : '')"></small>
                                                            <small><span class="fub-badge ai" x-show="it.aiAssisted">AI</span><span class="fub-badge" x-show="committed" x-text="it.live ? 'live' : (it.chainItemId !== null && it.chainItemId !== undefined ? (it.synced ? 'synced' : 'changed') : 'new')"></span></small>
                                                        </div>
                                                    </template>
                                                    <button class="fub-item fub-item-add" @click="openItem(null, l.key)" data-fub="add-item">+ Add item</button>
                                                </div>
                                            </div>
                                        </template>
                                        <div class="fub-layerbox" x-show="!published">
                                            <h3>Add a layer</h3>
                                            <p class="muted">Layers stack in this order: the first is drawn at the back (a background), the last on top.</p>
                                            <div class="fub-row">
                                                <input type="text" maxlength="32" placeholder="e.g. Background" x-model="newLayer.name" @keydown.enter="addLayer()" aria-label="New layer name" class="fub-input" style="max-width:260px" data-fub="layer-name">
                                                <label><input type="checkbox" x-model="newLayer.required"> required</label>
                                                <button class="fub-btn alt" @click="addLayer()" data-fub="add-layer">Add layer</button>
                                            </div>
                                        </div>
                                    </div>

                                    {{-- settings (before publish) --}}
                                    <div x-show="tab === 'settings'" class="fub-form fub-pad" role="tabpanel">
                                        <label>Name<input type="text" maxlength="40" :value="d.name" @change="saveSettings({name: $event.target.value})"></label>
                                        <label>Description<textarea maxlength="500" :value="d.description" @change="saveSettings({description: $event.target.value})"></textarea></label>
                                        <label>Royalty on resales (0-10 %, can only go down after publish)<input type="number" min="0" max="10" step="0.5" :value="(d.settings.royalty_bps || 0) / 100" @change="saveSettings({royalty_bps: Math.round(Number($event.target.value) * 100)})"></label>
                                        <label><span><input type="checkbox" :checked="d.settings.unique !== false" @change="saveSettings({unique: $event.target.checked})"> Every F.U.N. is a unique combination</span></label>
                                        <label>Max F.U.N.s (0 = your mint cap)<input type="number" min="0" :value="d.settings.max_supply || 0" @change="saveSettings({max_supply: Number($event.target.value)})"></label>
                                        <label>Licence for holders
                                            <select :value="d.settings.license || 'holder-commercial'" @change="saveSettings({license: $event.target.value})"><option value="holder-commercial">Holder may use commercially</option><option value="personal">Personal use</option><option value="cc0">CC0 (public domain)</option></select>
                                        </label>
                                        <p x-show="!committed"><button class="isl-link" @click="deleteDraft()">Delete this draft now</button> <span class="muted">(drafts and uploaded originals are deleted automatically after 90 days without changes)</span></p>
                                    </div>

                                    {{-- commit --}}
                                    <div x-show="tab === 'commit'" class="fub-pad" data-fub="commit-panel" role="tabpanel">
                                        <h3>Commit: burn FUB vouchers</h3>
                                        <p>Committing burns the vouchers you pick, reserves your FUB on Solana and puts its building on one of your islands. From then on your items are written to the chain while you keep editing.</p>
                                        <template x-if="assets">
                                            <div>
                                                {{-- vouchers as cards with their TerraKit illustration, one row (Luca 2026-11-28) --}}
                                                <div class="fub-vrow" role="group" aria-label="Your FUB vouchers" data-fub="vouchers">
                                                    <template x-for="v in voucherCards" :key="'v' + v.id">
                                                        <button type="button" class="fub-vcard" :class="{on: selVouchers.includes(v.id)}" :aria-pressed="selVouchers.includes(v.id) ? 'true' : 'false'"
                                                                :aria-label="v.rarity + ' FUB voucher ' + v.label" @click="toggleVoucher(v.id)" data-fub="voucher" :data-voucher="v.id">
                                                            <span class="fub-vimg"><img x-show="v.img" :src="v.img" alt="" loading="lazy" x-on:error="voucherImgError($event, v)"></span>
                                                            <span class="isl-chip" :class="'isl-r-' + v.rarity" x-text="v.rarity"></span>
                                                            <b x-text="v.label"></b>
                                                        </button>
                                                    </template>
                                                </div>
                                                <p x-show="!assets.vouchers.length" data-fub="no-vouchers">This wallet has no FUB vouchers. Bring yours over through <a href="/portal">the Portal</a> first.</p>
                                                <p x-show="selVouchers.length" x-text="'Selected ' + selVouchers.length + ': ' + capacity.slots + ' item slots, ' + capacity.mints.toLocaleString('en-US') + ' mints, ' + capacity.tier + ' tier (' + capacity.layers + ' layers)' + (capacity.txs > 1 ? ' · two signatures (commit 15, then absorb the rest)' : '')"></p>
                                                {{-- island at commit (Luca 2026-11-28): required, permanent, one FUB per island --}}
                                                <fieldset class="fub-isl-pick" data-fub="commit-islands">
                                                    <legend>Island for your FUB building</legend>
                                                    <p class="isl-error" x-show="!assets.islands.length">You need an Asteroid Island to commit a FUB. <a href="/islands/terraform">Terraform one</a> first.</p>
                                                    <p class="isl-error" x-show="assets.islands.length && !freeIslands.length">All your islands already host a FUB (one FUB per island). <a href="/islands/terraform">Terraform another island</a> first.</p>
                                                    <div class="fub-isl-list" role="radiogroup" aria-label="Island for your FUB building">
                                                        <template x-for="i in assets.islands" :key="'ci' + i.address">
                                                            <label class="fub-isl-opt" :class="{on: commitIsland === i.address, off: !i.free}" :data-island="i.address" :title="i.free ? '' : islandBlockReason(i)">
                                                                <input type="radio" class="fub-sr" name="commit-island" :value="i.address" :disabled="!i.free || !!busy" :checked="commitIsland === i.address" @change="pickCommitIsland(i)" :aria-label="i.name">
                                                                <span class="fub-isl-thumb" x-show="islandImg(i)"><img :src="islandImg(i)" alt="" loading="lazy"></span>
                                                                <span class="isl-chip" :class="'isl-r-' + i.rarity" x-text="i.rarity || 'island'"></span>
                                                                <b class="fub-isl-title" x-text="i.name"></b>
                                                                <span class="fub-isl-sub" x-text="short(i.address)"></span>
                                                                <small class="fub-isl-why" x-show="!i.free" x-text="islandBlockReason(i)"></small>
                                                            </label>
                                                        </template>
                                                    </div>
                                                </fieldset>
                                                <p class="fub-perm" role="note" data-fub="commit-permanent"><b>This is permanent.</b> The FUB building goes on the island you pick and stays there for good, even if you sell or transfer the island. One FUB per island; it can never be moved.</p>
                                                <button class="fub-btn" @click="commit()" :disabled="!selVouchers.length || !commitIsland || !!busy" data-fub="commit">Commit and burn</button>
                                                <p class="muted" x-show="!commitIsland || !selVouchers.length" data-fub="commit-needs" x-text="!selVouchers.length ? 'Pick at least one voucher' + (!commitIsland ? ' and an island' : '') + ' to commit.' : 'Pick an island to commit.'"></p>
                                                <p class="muted sf-small" x-text="'You sign one plain Solana transaction with ' + (wallet ? wallet.name : 'your wallet') + '; it is simulated against the program first.'"></p>
                                            </div>
                                        </template>
                                    </div>

                                    {{-- publish: the operator writes the draft, then the creator signs the exact manifest + terms --}}
                                    <div x-show="tab === 'publish'" class="fub-pad" data-fub="publish-panel" role="tabpanel">
                                        <h3>Publish</h3>
                                        {{-- the operator build (Luca 16 Dec): a friendly 2-5 minute wait, the page checks by itself (build-wait.mjs) --}}
                                        <template x-if="syncing || buildFailed">
                                            <div class="sf-build" :class="{failed: buildFailed}" data-fub="build-wait" role="status" aria-live="polite">
                                                <div class="sf-build-scene" aria-hidden="true">
                                                    <svg viewBox="0 0 220 150" class="sf-build-svg">
                                                        <g class="sf-build-stars"><circle cx="18" cy="20" r="1.6"/><circle cx="62" cy="12" r="1.2"/><circle cx="196" cy="26" r="1.8"/><circle cx="170" cy="8" r="1.1"/><circle cx="34" cy="60" r="1.1"/><circle cx="206" cy="70" r="1.3"/></g>
                                                        <g class="sf-build-isle">
                                                            <path d="M34 112 Q110 96 186 112 L170 126 Q140 146 110 148 Q80 146 52 128 Z" fill="#7B6CD9" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
                                                            <path d="M34 112 Q110 96 186 112 Q110 122 34 112 Z" fill="#91E3F9" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
                                                            <rect x="80" y="84" width="60" height="22" fill="#EF2AC1" stroke="#000" stroke-width="3"/>
                                                            <rect class="sf-build-b2" x="86" y="64" width="48" height="20" fill="#FFEE50" stroke="#000" stroke-width="3"/>
                                                            <rect class="sf-build-b3" x="94" y="46" width="32" height="18" fill="#91E3F9" stroke="#000" stroke-width="3"/>
                                                            <rect x="104" y="92" width="12" height="14" fill="#000"/>
                                                        </g>
                                                        <g class="sf-build-crane">
                                                            <path d="M168 110 V30 M168 30 H112 M168 30 L184 42" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>
                                                            <g class="sf-build-hook"><path d="M124 30 V40" stroke="#000" stroke-width="2"/><rect class="sf-build-block" x="116" y="40" width="16" height="12" fill="#FFEE50" stroke="#000" stroke-width="2.5"/></g>
                                                        </g>
                                                        <g class="sf-build-drop"><rect x="54" y="0" width="10" height="10" fill="#EF2AC1" stroke="#000" stroke-width="2"/></g>
                                                    </svg>
                                                </div>
                                                <div class="sf-build-text">
                                                    <template x-if="!buildFailed">
                                                        <div>
                                                            <h3>Building your FUB on chain</h3>
                                                            <p class="sf-build-eta">This takes <b>2&ndash;5 minutes</b>. Stay on this page: it checks by itself and tells you as soon as it&rsquo;s done. You can also close it, the build carries on.</p>
                                                            <div class="sf-build-bar" role="progressbar" aria-label="Build progress" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="buildProg.pct"><i :style="'width:' + buildProg.pct + '%'"></i></div>
                                                            <p class="sf-build-count"><span x-text="buildProg.total ? buildProg.done + ' of ' + buildProg.total + ' items on chain' : 'Starting'"></span> · <span x-text="buildElapsed" data-fub="build-elapsed"></span></p>
                                                            <p class="sf-build-fun" x-text="buildFun" data-fub="build-fun"></p>
                                                            <ol class="sf-build-steps" data-fub="build-steps">
                                                                <template x-for="(st, i) in buildSteps" :key="i"><li :class="st.state"><i aria-hidden="true" x-text="st.state === 'done' ? '\u2713' : ''"></i><span x-text="st.label"></span></li></template>
                                                            </ol>
                                                            <p class="sf-build-last" x-show="buildLast"><small x-text="'Just written: ' + buildLast"></small></p>
                                                        </div>
                                                    </template>
                                                    <template x-if="buildFailed">
                                                        <div>
                                                            <h3>The build hit a snag</h3>
                                                            <p>Nothing is lost: your draft and your FUB are safe. Try again and the operator picks it up on its next run (2&ndash;5 minutes).</p>
                                                            <p class="isl-error" x-show="d.syncError" x-text="d.syncError"></p>
                                                            <button class="fub-btn" @click="requestSync()" :disabled="!!busy" data-fub="build-retry">Try again</button>
                                                        </div>
                                                    </template>
                                                </div>
                                            </div>
                                        </template>
                                        <div class="fub-bound" data-fub="publish-sync" x-show="!syncing && !buildFailed">
                                            <span class="fub-bound-label">On chain</span>
                                            <b x-text="syncLabel"></b>
                                            <span x-show="d.fub">FUB <a class="mono" :href="explorerAddr(d.fub)" target="_blank" rel="noopener" x-text="short(d.fub)"></a> on island <span class="mono" x-text="short(d.island)"></span></span>
                                            <small x-show="d.syncState !== 'idle'">Your layers and items are written to the chain by the FUB operator. This page updates by itself.</small>
                                            <small x-show="operatorCount === 0" data-fub="no-operator">No operator key is registered in the FUB program on this cluster yet, so nothing is written for now. Your draft stays safe here.</small>
                                            <small><button class="isl-link" @click="requestSync()" :disabled="!!busy" data-fub="request-sync">Write my latest changes</button></small>
                                        </div>
                                        <template x-if="check && !syncing && !buildFailed">
                                            <div>
                                                <template x-for="b in check.blockers"><p class="isl-error" x-text="b"></p></template>
                                                <template x-for="p in check.problems"><p class="isl-error" x-text="p" data-fub="problem"></p></template>
                                                <template x-if="d.island">
                                                    <div class="fub-bound sf-isl-bound" data-fub="publish-island">
                                                        <span class="sf-isl-thumb" x-show="homeIsland"><img :src="homeIsland ? homeIsland.img : ''" alt="" loading="lazy"></span>
                                                        <span class="fub-bound-label">Island</span>
                                                        <b x-text="homeIslandLabel"></b>
                                                        <a class="isl-link" x-show="homeIsland && homeIsland.url" :href="homeIsland ? homeIsland.url : '#'">Visit</a>
                                                        <small>Chosen at commit, permanent: your FUB building already stands there and stays with the island.</small>
                                                    </div>
                                                </template>
                                                <template x-if="!check.blockers.length">
                                                    <div>
                                                        <p x-text="check.items + ' items in ' + check.layers + ' layers · ' + check.tier + ' tier · heaviest F.U.N. ' + fmtBytes(check.heaviest) + ' of ' + fmtBytes(check.cap)"></p>
                                                        <p class="isl-n-ok" x-show="check.ok" data-fub="manifest-ok">The chain matches your draft: every item, price and text is what you sign.</p>
                                                        <p class="mono muted" style="font-size:12px;word-break:break-all" x-text="'Manifest ' + check.manifest" data-fub="manifest"></p>
                                                        <details><summary x-text="'What it covers (' + check.opsText.length + ' steps, rebuilt from the program’s own events)'"></summary>
                                                            <ol class="sf-ops"><template x-for="(t, i) in check.opsText" :key="i"><li x-text="t"></li></template></ol>
                                                        </details>
                                                        <details><summary>Creator terms</summary>
                                                            <pre class="sf-terms-text" x-text="BOOT.terms ? BOOT.terms.text : ''"></pre>
                                                            <p class="muted sf-small" x-text="'Terms hash ' + (BOOT.terms ? BOOT.terms.hash : '') + (termsOk ? ' (checked in your browser)' : ' (does not match!)')"></p>
                                                        </details>
                                                        <label style="display:flex;gap:8px;margin:10px 0"><input type="checkbox" x-model="terms" data-fub="terms"> I accept the creator terms. Publishing is final.</label>
                                                        <button class="fub-btn" @click="publish()" :disabled="!canPublish || !!busy" data-fub="publish">Publish</button>
                                                    </div>
                                                </template>
                                            </div>
                                        </template>
                                        <button class="isl-link" x-show="!syncing" @click="preflight()">Check again</button>
                                        <details class="sf-oplog" x-show="syncLog.length"><summary>Operator log</summary>
                                            <ol class="sf-log" data-fub="sync-log"><template x-for="(e, i) in syncLog" :key="i"><li :class="{err: !e.ok}"><span x-text="e.label"></span> <a class="isl-link" x-show="explorerTx(e.signature)" :href="explorerTx(e.signature)" target="_blank" rel="noopener">tx</a><small class="isl-error" x-show="e.error" x-text="e.error"></small></li></template></ol>
                                        </details>
                                    </div>

                                    {{-- manage (after publish) --}}
                                    <div x-show="tab === 'manage'" class="fub-pad" data-fub="manage-panel" role="tabpanel">
                                        {{-- the operator build (Luca 16 Dec): a friendly 2-5 minute wait, the page checks by itself (build-wait.mjs) --}}
                                        <template x-if="syncing || buildFailed">
                                            <div class="sf-build" :class="{failed: buildFailed}" data-fub="build-wait" role="status" aria-live="polite">
                                                <div class="sf-build-scene" aria-hidden="true">
                                                    <svg viewBox="0 0 220 150" class="sf-build-svg">
                                                        <g class="sf-build-stars"><circle cx="18" cy="20" r="1.6"/><circle cx="62" cy="12" r="1.2"/><circle cx="196" cy="26" r="1.8"/><circle cx="170" cy="8" r="1.1"/><circle cx="34" cy="60" r="1.1"/><circle cx="206" cy="70" r="1.3"/></g>
                                                        <g class="sf-build-isle">
                                                            <path d="M34 112 Q110 96 186 112 L170 126 Q140 146 110 148 Q80 146 52 128 Z" fill="#7B6CD9" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
                                                            <path d="M34 112 Q110 96 186 112 Q110 122 34 112 Z" fill="#91E3F9" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
                                                            <rect x="80" y="84" width="60" height="22" fill="#EF2AC1" stroke="#000" stroke-width="3"/>
                                                            <rect class="sf-build-b2" x="86" y="64" width="48" height="20" fill="#FFEE50" stroke="#000" stroke-width="3"/>
                                                            <rect class="sf-build-b3" x="94" y="46" width="32" height="18" fill="#91E3F9" stroke="#000" stroke-width="3"/>
                                                            <rect x="104" y="92" width="12" height="14" fill="#000"/>
                                                        </g>
                                                        <g class="sf-build-crane">
                                                            <path d="M168 110 V30 M168 30 H112 M168 30 L184 42" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>
                                                            <g class="sf-build-hook"><path d="M124 30 V40" stroke="#000" stroke-width="2"/><rect class="sf-build-block" x="116" y="40" width="16" height="12" fill="#FFEE50" stroke="#000" stroke-width="2.5"/></g>
                                                        </g>
                                                        <g class="sf-build-drop"><rect x="54" y="0" width="10" height="10" fill="#EF2AC1" stroke="#000" stroke-width="2"/></g>
                                                    </svg>
                                                </div>
                                                <div class="sf-build-text">
                                                    <template x-if="!buildFailed">
                                                        <div>
                                                            <h3>Building your FUB on chain</h3>
                                                            <p class="sf-build-eta">This takes <b>2&ndash;5 minutes</b>. Stay on this page: it checks by itself and tells you as soon as it&rsquo;s done. You can also close it, the build carries on.</p>
                                                            <div class="sf-build-bar" role="progressbar" aria-label="Build progress" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="buildProg.pct"><i :style="'width:' + buildProg.pct + '%'"></i></div>
                                                            <p class="sf-build-count"><span x-text="buildProg.total ? buildProg.done + ' of ' + buildProg.total + ' items on chain' : 'Starting'"></span> · <span x-text="buildElapsed" data-fub="build-elapsed"></span></p>
                                                            <p class="sf-build-fun" x-text="buildFun" data-fub="build-fun"></p>
                                                            <ol class="sf-build-steps" data-fub="build-steps">
                                                                <template x-for="(st, i) in buildSteps" :key="i"><li :class="st.state"><i aria-hidden="true" x-text="st.state === 'done' ? '\u2713' : ''"></i><span x-text="st.label"></span></li></template>
                                                            </ol>
                                                            <p class="sf-build-last" x-show="buildLast"><small x-text="'Just written: ' + buildLast"></small></p>
                                                        </div>
                                                    </template>
                                                    <template x-if="buildFailed">
                                                        <div>
                                                            <h3>The build hit a snag</h3>
                                                            <p>Nothing is lost: your draft and your FUB are safe. Try again and the operator picks it up on its next run (2&ndash;5 minutes).</p>
                                                            <p class="isl-error" x-show="d.syncError" x-text="d.syncError"></p>
                                                            <button class="fub-btn" @click="requestSync()" :disabled="!!busy" data-fub="build-retry">Try again</button>
                                                        </div>
                                                    </template>
                                                </div>
                                            </div>
                                        </template>
                                        <p><a class="fub-btn" :href="'/fub/' + d.chainId" data-fub="open-builder">Open the public builder</a></p>
                                        <div class="fub-row">
                                            <button class="fub-btn alt" @click="creatorAction('pause')">Pause minting</button>
                                            <button class="fub-btn alt" @click="creatorAction('resume')">Resume</button>
                                            <button class="fub-btn alt" @click="creatorAction('close')">Close for good</button>
                                        </div>
                                        <h3>New items</h3>
                                        <p class="muted">Add items to free slots in your existing layers (Layers tab). Once the operator has written them, make them live with your signature:</p>
                                        <button class="fub-btn" @click="commitAdditions()" x-show="!MOCK">Make new items live</button>
                                    </div>

                                    {{-- ======== design assistant: the vending machine (Desiglicious on Solana: name, sizes and prices come from its API) ======== --}}
                                    <template x-if="assistant">
                                    <div class="fub-vm" x-show="tab === 'assistant'" role="tabpanel" data-fub="assistant" x-effect="aBind(wallet, signedIn, d && d.id)" :class="{'is-dry': assistant.dry, 'is-busy': !!assistant.busy, 'is-off': !assistant.authed || !assistant.tank}">
                                        {{-- display: name + tank gauge --}}
                                        <div class="fub-vm-sign">
                                            <svg class="fub-vm-logo" viewBox="0 0 40 44" aria-hidden="true"><path d="M8 14h24l-3 26a3 3 0 0 1-3 2.6H14a3 3 0 0 1-3-2.6L8 14z" fill="#91E3F9" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M10.3 24h19.4l-1.8 15.7a3 3 0 0 1-3 2.6H15.1a3 3 0 0 1-3-2.6L10.3 24z" fill="#EF2AC1"/><path d="M5 14h30" stroke="#000" stroke-width="4" stroke-linecap="round"/><path d="M23 14l4-11h7" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 14h24l-3 26a3 3 0 0 1-3 2.6H14a3 3 0 0 1-3-2.6L8 14z" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg>
                                            <b class="fub-vm-name" x-text="assistant.meta ? assistant.meta.name : 'Design assistant'"></b>
                                            <template x-if="assistant.authed && assistant.tank">
                                                <div class="fub-vm-tank" data-fub="assistant-tank" :class="{low: aTankLow(), empty: Number(assistant.tank.balance) <= 0}" x-effect="aSeeTank(assistant.tank.balance)">
                                                    <span class="fub-vm-tank-label">Tank</span>
                                                    <span class="fub-vm-gauge" role="meter" aria-label="Tank level" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="aTankPct()" :aria-valuetext="fmtDust2(assistant.tank.balance) + ' in your tank'"><i :style="'width:' + aTankPct() + '%'"></i></span>
                                                    <b class="fub-vm-balance" x-text="fmtDust2(assistant.tank.balance)" data-fub="assistant-balance"></b>
                                                </div>
                                            </template>
                                        </div>

                                        {{-- not signed in / not reachable --}}
                                        <template x-if="!assistant.authed || !assistant.tank">
                                            <div class="fub-vm-off">
                                                <p class="isl-error" x-show="assistant.error" x-text="assistant.error" role="alert"></p>
                                                <template x-if="assistant.meta && !assistant.authed">
                                                    <div><p>Sign in to the assistant with your Solana wallet (a free signature, no transaction).</p><button class="fub-btn" @click="aLogin()" :disabled="!!assistant.busy" data-fub="assistant-login">Sign in</button></div>
                                                </template>
                                                <p class="muted" x-show="assistant.busy" x-text="assistant.busy"></p>
                                                <p class="muted" x-show="!assistant.busy && !assistant.error && (!assistant.meta || assistant.authed)">Starting the machine…</p>
                                            </div>
                                        </template>

                                        <template x-if="assistant.authed && assistant.tank">
                                        <div class="fub-vm-body">
                                            {{-- glass window: the conversation is the ONLY scrollable area of the machine --}}
                                            <div class="fub-vm-glass">
                                                <div class="fub-vm-total" x-show="assistant.convTotal > 0 || assistant.live"><span>This conversation</span><b x-text="fmtDust2(Number(assistant.convTotal || 0) + (assistant.live ? Number(assistant.live.burned || 0) : 0)) + ' burned'" data-fub="assistant-conv-total"></b></div>
                                                <div class="msgs" tabindex="0" role="log" aria-label="Conversation with the assistant" aria-live="polite" data-fub="assistant-msgs"
                                                     @scroll.passive="aScrolled($el)" x-effect="aFollow($el, assistant.messages.length, assistant.busy)">
                                                    <p class="fub-vm-empty" x-show="!assistant.messages.length">Pick a size, then tell the machine what to make or change. It works on this draft only.</p>
                                                    <template x-for="(m, mi) in assistant.messages" :key="mi">
                                                        <div class="m" :class="m.role">
                                                            <div class="t md" x-show="m.role === 'assistant'" x-html="m.role === 'assistant' ? aMd(m.content) : ''" data-fub="assistant-reply"></div>
                                                            <span class="t" x-show="m.role !== 'assistant'" x-text="m.content"></span>
                                                            <template x-if="m.receipt">
                                                                <details class="fub-vm-receipt">
                                                                    <summary><b x-show="aBurned(m.receipt)" x-text="aBurned(m.receipt)" data-fub="assistant-burned"></b><span x-text="aReceiptShort(m.receipt)"></span></summary>
                                                                    <small data-fub="assistant-receipt" x-text="aReceipt(m.receipt)"></small>
                                                                </details>
                                                            </template>
                                                        </div>
                                                    </template>
                                                    <div class="m assistant fub-vm-typing" x-show="assistant.busy && assistant.live" aria-hidden="true"><i></i><i></i><i></i></div>
                                                </div>
                                                <button type="button" class="fub-vm-jump" x-show="assistant.unseen" x-cloak @click="aJump()" x-text="'↓ New messages'"></button>
                                            </div>

                                            {{-- control panel: sizes (chunky buttons) + coin slot --}}
                                            <div class="fub-vm-controls">
                                                <div class="fub-vm-levels" role="group" aria-label="Message size" data-fub="assistant-levels">
                                                    <template x-for="(l, i) in assistant.meta.levels" :key="l.key">
                                                        <button type="button" class="fub-vm-level" :class="['s' + Math.min(i, 2), assistant.level === l.key ? 'on' : '']" :aria-pressed="assistant.level === l.key ? 'true' : 'false'" @click="assistant.level = l.key" :data-level="l.key">
                                                            <svg viewBox="0 0 24 30" aria-hidden="true"><path d="M5 9h14l-1.7 17a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8L5 9z" fill="#fff" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 9h18" stroke="#000" stroke-width="3" stroke-linecap="round"/><path d="M14 9l2.5-7H21" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                            <b x-text="l.name"></b>
                                                            <small x-text="aLevelBurn(l)"></small>
                                                        </button>
                                                    </template>
                                                </div>
                                                {{-- admin wallets only (the API 404s /admin/subscription for everyone else): engine switch, TEST ONLY --}}
                                                <template x-if="assistant.sub">
                                                    <details class="fub-vm-admin" data-fub="assistant-engine" :open="assistant.sub.pref.engine === 'subscription'">
                                                        <summary><b>Engine (admin)</b> <span x-text="assistant.sub.pref.engine === 'subscription' ? 'Subscription · ' + ((aSubVendor() || {}).label || '') + ' ' + assistant.sub.pref.mode.toUpperCase() : 'API keys'" data-fub="assistant-engine-current"></span>
                                                            <i class="dot" :class="assistant.sub.bridge.online ? 'on' : 'off'" :title="aSubBridgeTitle()" aria-hidden="true"></i></summary>
                                                        <div class="fub-vm-admin-row" role="radiogroup" aria-label="Engine">
                                                            <label><input type="radio" name="fub-vm-engine" value="api" :checked="assistant.sub.pref.engine === 'api'" @change="aSubSave({engine: 'api'})" :disabled="assistant.subBusy"> API keys</label>
                                                            <label><input type="radio" name="fub-vm-engine" value="subscription" :checked="assistant.sub.pref.engine === 'subscription'" @change="aSubSave({engine: 'subscription'})" :disabled="assistant.subBusy || !assistant.sub.available" data-fub="assistant-engine-sub"> Subscription</label>
                                                        </div>
                                                        <div class="fub-vm-admin-row">
                                                            <label>Vendor <select :value="assistant.sub.pref.vendor" @change="aSubSave({vendor: $event.target.value, mode: 'cli'})" :disabled="assistant.subBusy" data-fub="assistant-engine-vendor">
                                                                <template x-for="v in assistant.sub.vendors" :key="v.key"><option :value="v.key" x-text="aSubOption(v)" :selected="v.key === assistant.sub.pref.vendor"></option></template>
                                                            </select></label>
                                                            <label>Mode <select :value="assistant.sub.pref.mode" @change="aSubSave({mode: $event.target.value})" :disabled="assistant.subBusy" data-fub="assistant-engine-mode">
                                                                <template x-for="m in ((aSubVendor() || {}).modes || ['cli'])" :key="m"><option :value="m" x-text="m === 'cli' ? 'CLI (-p)' : 'Direct'" :selected="m === assistant.sub.pref.mode"></option></template>
                                                            </select></label>
                                                        </div>
                                                        <p class="fub-vm-hint" x-show="assistant.sub.pref.engine === 'subscription'" x-text="aSubLine()" data-fub="assistant-engine-map"></p>
                                                        <p class="fub-vm-hint warn" x-show="!assistant.sub.available" x-text="'Not available on this server (' + assistant.sub.refusal + ').'"></p>
                                                        <p class="fub-vm-hint warn" x-show="assistant.sub.available && !assistant.sub.bridge.online" data-fub="assistant-engine-offline">Subscription engine offline: the subscription bridge is not connected. Messages on “Subscription” are refused and nothing is charged.</p>
                                                        <p class="fub-vm-hint warn" x-show="aSubNote()" x-text="aSubNote()" data-fub="assistant-engine-vendor-note"></p>
                                                        <p class="fub-vm-hint" x-show="assistant.subNote" x-text="assistant.subNote" role="status"></p>
                                                        <p class="fub-vm-hint">Test only: runs on the owner's own subscriptions through a subscription bridge; charged at the API-equivalent rate (<span x-text="assistant.sub.charge"></span>).</p>
                                                    </details>
                                                </template>
                                                <div class="fub-vm-coin" data-fub="assistant-refill" :class="{open: assistant.slotOpen || assistant.dry}">
                                                    <button type="button" class="fub-vm-slot" @click="assistant.slotOpen = !assistant.slotOpen" :aria-expanded="(assistant.slotOpen || assistant.dry) ? 'true' : 'false'" aria-controls="fub-vm-drawer">
                                                        <svg viewBox="0 0 34 30" aria-hidden="true"><rect x="2" y="2" width="30" height="26" rx="6" fill="#C7BCFB" stroke="#000" stroke-width="3"/><rect x="15" y="7" width="4" height="16" rx="2" fill="#000"/></svg>
                                                        <span>Insert ĐUST</span>
                                                    </button>
                                                    <div class="fub-vm-drawer" id="fub-vm-drawer">
                                                        <label class="fub-vm-amount"><span>Đ</span><input type="text" inputmode="numeric" x-model="assistant.refillAmount" :placeholder="assistant.meta.refill.min + '–' + assistant.meta.refill.max.toLocaleString('en-US')" aria-label="Refill amount in ĐUST" @keydown.enter.prevent="aRefill()" data-fub="assistant-refill-amount"></label>
                                                        <div class="fub-vm-chips"><template x-for="p in (assistant.meta.refill.chips || [])"><button type="button" :class="{on: String(assistant.refillAmount) === String(p)}" @click="assistant.refillAmount = String(p)" x-text="fmtDustShort(p)" :title="fmtDust(p)" :aria-label="'Set the refill amount to ' + fmtDust(p)"></button></template></div>
                                                        <button type="button" class="fub-vm-refill" @click="aRefill()" :disabled="!!aRefillError() || !!assistant.busy" data-fub="assistant-refill-btn">Refill <small>(burn)</small></button>
                                                        <p class="fub-vm-hint warn" x-show="assistant.refillAmount !== '' && aRefillError()" x-text="aRefillError()" role="alert"></p>
                                                        <p class="fub-vm-hint fub-vm-note3" x-text="aNote()"></p>
                                                    </div>
                                                </div>
                                                <p class="fub-vm-left" x-show="aMsgsLeft()" x-text="aMsgsLeft()" data-fub="assistant-left"></p>
                                                <p class="fub-vm-note" x-text="aNote()" data-fub="assistant-note"></p>
                                            </div>

                                            {{-- dispenser: notices, status, keypad (text + voice + send) --}}
                                            <div class="fub-vm-tray">
                                                <p class="fub-vm-alert" x-show="assistant.error" role="alert"><span x-text="assistant.error"></span> <button type="button" class="isl-link" @click="assistant.error = ''" aria-label="Dismiss this message">Dismiss</button></p>
                                                <template x-if="assistant.dry">
                                                    <div class="fub-vm-alert dry" data-fub="assistant-dry"><p>Your tank ran dry. Refill to continue: your changes so far are saved, and the assistant picks up where it stopped when you say “continue”.</p>
                                                        <button class="fub-btn" @click="aRefill()" :disabled="!!aRefillError() || !!assistant.busy" x-text="'Refill ' + (aRefillError() ? '' : fmtDust(Number(String(assistant.refillAmount).replace(/[,\s_]/g, ''))))"></button></div>
                                                </template>
                                                {{-- work budget: one block of a bigger request is done; one click sends "continue" at the same level --}}
                                                <template x-if="assistant.paused && !assistant.busy && !assistant.dry">
                                                    <div class="fub-vm-alert ask" data-fub="assistant-paused"><p x-text="assistant.paused.line"></p>
                                                        <ol x-show="assistant.paused.remaining.length" data-fub="assistant-remaining"><template x-for="(b, i) in assistant.paused.remaining" :key="i"><li x-text="b"></li></template></ol>
                                                        <button class="fub-btn" data-fub="assistant-continue" @click="aContinue()" :disabled="!!assistant.busy">Continue</button></div>
                                                </template>
                                                <template x-if="assistant.confirm"><div class="fub-vm-alert ask" data-fub="assistant-confirm"><p x-text="assistant.confirm.summary"></p><button class="fub-btn" @click="aConfirm(true)">Confirm</button> <button class="fub-btn alt" @click="aConfirm(false)">Cancel</button></div></template>
                                                {{-- voice: up to 10 min (or what the tank affords), live timer + Đ counter while recording --}}
                                                <p class="fub-vm-status rec" x-show="assistant.recording" data-fub="assistant-rec">
                                                    <b class="dot">&#9679; REC</b>
                                                    <b data-fub="assistant-rec-timer" x-text="mmss(assistant.recSec) + ' / ' + mmss(assistant.recLimit)"></b>
                                                    <b data-fub="assistant-rec-cost" x-text="fmtDust2(aRecCost())"></b>
                                                    <span x-text="'(' + fmtDust2(aVoiceRate() * 60) + ' per minute)'"></span>
                                                </p>
                                                <p class="fub-vm-status" x-show="!assistant.recording && assistant.busy" role="status"><i class="led" aria-hidden="true"></i><span x-text="assistant.busy" data-fub="assistant-busy"></span></p>
                                                <p class="fub-vm-status note" x-show="!assistant.recording && !assistant.busy && assistant.voiceNote" x-text="assistant.voiceNote" data-fub="assistant-voice-note"></p>
                                                <p class="fub-vm-status note" x-show="!assistant.recording && !assistant.busy && !assistant.voiceNote && assistant.refillNote" role="status" data-fub="assistant-refill-note"><span x-text="assistant.refillNote"></span> <a class="isl-link" x-show="explorerTx(assistant.refillSig)" :href="explorerTx(assistant.refillSig)" target="_blank" rel="noopener">View on Solana Explorer</a></p>
                                                <div class="fub-vm-keys">
                                                    <textarea x-model="assistant.input" placeholder="Describe what to make or change…" aria-label="Your message to the assistant" @keydown.enter="if ($event.metaKey || $event.ctrlKey) { $event.preventDefault(); aSend(); }" data-fub="assistant-input"></textarea>
                                                    <button type="button" class="fub-vm-key voice" :class="{rec: assistant.recording}" @click="aRecord()" :disabled="!assistant.recording && !!assistant.busy" :aria-label="assistant.recording ? 'Stop recording' : 'Record a voice message'" data-fub="assistant-voice">
                                                        <svg x-show="!assistant.recording" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="#fff" stroke="#000" stroke-width="2.2"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5v3.5M8.5 22h7" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/></svg>
                                                        <svg x-show="assistant.recording" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5" fill="#fff" stroke="#000" stroke-width="2.2"/></svg>
                                                        <span x-text="assistant.recording ? 'Stop' : 'Voice'"></span>
                                                    </button>
                                                    <button type="button" class="fub-vm-key send" @click="aSend()" :disabled="!!assistant.busy || assistant.recording" data-fub="assistant-send">
                                                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12l17-8-5 8 5 8-17-8z" fill="#fff" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/></svg>
                                                        <span>Send</span>
                                                    </button>
                                                </div>
                                                <div class="fub-vm-foot">
                                                    <small class="fub-vm-hint fub-vm-note2" x-text="aNote()"></small>
                                                    <small class="fub-vm-hint" x-show="!assistant.recording" x-text="'Voice: up to ' + mmss(aVoiceLimit()) + (aVoiceLimit() < (assistant.meta.voice ? assistant.meta.voice.maxSeconds : 600) ? ' (what your tank can pay)' : '') + ' · ' + fmtDust2(aVoiceRate() * 60) + ' per minute'" data-fub="assistant-voice-limit"></small>
                                                </div>
                                            </div>
                                        </div>
                                        </template>
                                    </div>
                                    </template>

                                </div>
                            </div>
                        </div>
                        <span class="connector"></span>
                    </div>
                </div>

                {{-- ================= RIGHT: the big preview (the builder's machine) ================= --}}
                <div class="flovatar-machine fub-shell_machine">
                    <div class="widget-frame machine-frame no-bg">
                        <div class="widget-content machine-box no-bg">
                            <div class="machine fub-shell_stage">
                                <div class="flovatar-img"><img class="builder-svg" x-show="previewUrl" :src="previewUrl" alt="Preview of your F.U.N. with the selected items" data-fub="studio-preview"></div>
                            </div>
                        </div>
                    </div>
                    <ul class="btns-list">
                        <li x-show="hasAssistant"><button type="button" @click="openAssistant()" class="btn btn-orange btn-tall fub-btn-wide" :class="{active: tab === 'assistant'}" data-fub="assistant-open" :aria-label="'Open ' + assistantName"><span class="inner" x-text="assistantName"></span></button></li>
                        <li><button type="button" @click="shuffle()" class="btn btn-lilac btn-tall" title="Show a random combination of your items"><span class="inner">Randomize</span></button></li>
                        <li x-show="previewUrl"><a :href="previewUrl" target="_blank" rel="noopener" class="btn btn-lilac btn-icon" title="Open the preview in a new tab" aria-label="Open the preview in a new tab"><span class="inner"><i class="icon-camera" aria-hidden="true"></i></span></a></li>
                    </ul>
                </div>
            </div>
            </template>
        </div>
    </div>

    {{-- ======== item dialog ======== --}}
    <template x-if="d">
    <div class="fub-dialog" x-show="formOpen" x-cloak @keydown.escape.window="formOpen = false" role="dialog" aria-modal="true" :aria-label="form.id ? 'Edit item' : 'New item'">
        <div class="fub-form" data-fub="item-dialog">
            <h3 x-text="form.id ? 'Edit item' : 'New item'"></h3>
            <label>SVG file <span class="muted">(3000×3000 canvas, shapes only: no text, no scripts, no external images; up to 32 KB after cleaning, 64 KB for a large item)</span>
                <input type="file" accept=".svg,image/svg+xml" @change="pickFile($event)" data-fub="item-file">
            </label>
            <template x-if="form.check">
                <div>
                    <template x-for="e in form.check.errors"><p class="isl-error" x-text="e"></p></template>
                    <template x-for="w in form.check.warnings"><p class="muted" x-text="'⚠ ' + w"></p></template>
                    <template x-if="form.check.server">
                        <p :class="form.check.server.ok ? 'isl-n-ok' : 'isl-error'" x-text="form.check.server.ok ? ('Clean: ' + fmtBytes(form.check.server.size) + (form.check.server.removed.length ? ' · removed ' + form.check.server.removed.length + ' thing(s)' : '')) : form.check.server.errors.join(' ')"></p>
                    </template>
                </div>
            </template>
            <label>Layer<select x-model="form.layer"><template x-for="l in d.layers" :key="l.key"><option :value="l.key" x-text="l.name" :selected="l.key === form.layer"></option></template></select></label>
            <label>Name<input type="text" maxlength="40" x-model="form.name" data-fub="item-name"></label>
            <label>Description<textarea maxlength="200" x-model="form.description"></textarea></label>
            <label>Rarity<select x-model="form.rarity"><template x-for="r in RARITIES"><option :value="r" x-text="r" :selected="r === form.rarity"></option></template></select></label>
            <label>Price in ĐUST (minimum Đ1)<input type="number" min="1" step="1" x-model.number="form.price" data-fub="item-price"></label>
            <label>Supply
                <select x-model="form.supply"><option value="unlimited">Unlimited</option><option value="capped">Limited edition</option><option value="curve">Price curve (rises with every mint)</option></select>
            </label>
            <label x-show="form.supply !== 'unlimited'">Max mints of this item<input type="number" min="1" x-model.number="form.max_mint"></label>
            <label x-show="form.supply === 'curve'">Increase per mint (%, up to 10)<input type="number" min="0.01" max="10" step="0.01" :value="(form.curve_bps / 100).toFixed(2)" @input="form.curve_bps = Math.round(Number($event.target.value) * 100)"></label>
            <label x-show="form.supply === 'curve'">Ceiling price (ĐUST)<input type="number" :min="form.price" x-model.number="form.price_cap"></label>
            <label><span><input type="checkbox" x-model="form.large"> Large item (64 KB budget, limited per FUB)</span></label>
            <div class="fub-row">
                <button class="fub-btn" @click="saveItem()" :disabled="!!busy || (form.check && !form.check.ok) || (form.check && form.check.server && !form.check.server.ok)" data-fub="item-save">Save item</button>
                <button class="fub-btn alt" @click="formOpen = false">Cancel</button>
            </div>
        </div>
    </div>
    </template>
    {{-- ======== the operator build is done: confetti (party-js) + go see it on the island (Luca 16 Dec) ======== --}}
    <template x-if="buildDone">
    <div class="fub-modal" @keydown.escape.window="closeBuildDone()" data-fub="build-done">
        <div class="fub-modal_back" @click="closeBuildDone()" aria-hidden="true"></div>
        <div class="fub-modal_box sf-built" role="dialog" aria-modal="true" aria-labelledby="fub-built-title" aria-describedby="fub-built-body" x-init="$nextTick(() => { const b = $el.querySelector('[data-fub=built-go]') || $el.querySelector('button'); b && b.focus(); })">
            <span class="sf-built-img" x-show="homeIsland"><img :src="homeIsland ? homeIsland.img : ''" alt=""></span>
            <h3 id="fub-built-title" x-text="buildDone.published ? 'Your new items are on chain!' : 'Your FUB is on chain!'"></h3>
            <div id="fub-built-body">
                <p x-text="(buildDone.published ? 'Every new item of \u201c' : 'Every layer and item of \u201c') + d.name + '\u201d is written to Solana. Its building stands on ' + homeIslandLabel + ': go and have a look!'"></p>
                <p class="muted" x-text="buildDone.published ? 'Next: make the new items live in the Manage tab.' : 'Next: publish it to open minting (Publish tab).'"></p>
            </div>
            <div class="fub-modal_actions">
                <button type="button" class="fub-btn alt" @click="closeBuildDone(true)" x-text="buildDone.published ? 'Stay here' : 'Publish next'"></button>
                <a class="fub-btn" x-show="homeIsland && homeIsland.url" :href="homeIsland ? homeIsland.url : '#'" data-fub="built-go">Go to my island</a>
            </div>
        </div>
    </div>
    </template>

    {{-- ======== in-page confirm (no native confirm()) ======== --}}
    <template x-if="dlg">
    <div class="fub-modal" @keydown.escape.window="dlgClose(false)" data-fub="confirm-dialog">
        <div class="fub-modal_back" @click="dlgClose(false)" aria-hidden="true"></div>
        <div class="fub-modal_box" x-ref="dlg" role="alertdialog" aria-modal="true" aria-labelledby="fub-dlg-title" aria-describedby="fub-dlg-body" x-init="$nextTick(() => { const b = $el.querySelector('[data-dlg-cancel]'); b && b.focus(); })">
            <h3 id="fub-dlg-title" x-text="dlg.title"></h3>
            <div id="fub-dlg-body"><p x-text="dlg.body"></p><p class="fub-perm" x-show="dlg.warn" x-text="dlg.warn"></p></div>
            <div class="fub-modal_actions">
                <button type="button" class="fub-btn alt" data-dlg-cancel @click="dlgClose(false)">Cancel</button>
                <button type="button" class="fub-btn" :class="{danger: dlg.danger}" @click="dlgClose(true)" x-text="dlg.ok" data-fub="confirm-ok"></button>
            </div>
        </div>
    </div>
    </template>

    {{-- ======== tank refill: vending-machine dialog (burn notice, balances, pay with ĐUST on Solana: refill_tank) ======== --}}
    <template x-if="rf">
    <div class="fub-modal" @keydown.window="rfKey($event)" data-fub="refill-dialog">
        <div class="fub-modal_back" @click="rfClose()" aria-hidden="true"></div>
        <div class="fub-modal_box fub-rf" x-ref="rf" role="dialog" aria-modal="true" aria-labelledby="fub-rf-title" aria-describedby="fub-rf-burn">
            <div class="fub-rf_sign">
                <small>Refill the tank</small>
                <h3 id="fub-rf-title"><span class="sr-only">Refill amount: </span><span x-text="fmtDust(rf.amount)" data-fub="refill-amount"></span></h3>
            </div>
            <p id="fub-rf-burn" class="fub-rf_burn"><b>Burn notice.</b> Your ĐUST is burned on Solana and credited to your tank; it can't be withdrawn.</p>
            <dl class="fub-rf_bal">
                <div><dt>Your ĐUST</dt><dd x-text="fmtDust2(dust)" data-fub="refill-dust-balance"></dd></div>
                <div x-show="sol !== null"><dt>Your SOL (fees)</dt><dd x-text="sol !== null ? (sol / 1e9).toLocaleString('en-US', {maximumFractionDigits: 4}) : ''" data-fub="refill-sol-balance"></dd></div>
            </dl>
            <div class="fub-rf_opts" role="radiogroup" aria-label="Pay with">
                <label class="fub-rf_opt" :class="{on: rf.method === 'dust', off: !rfOpts().dustOk}">
                    <input type="radio" name="fub-rf-method" value="dust" x-model="rf.method" :disabled="!rfOpts().dustOk" data-rf-method="dust" aria-describedby="fub-rf-dust-note">
                    <span class="fub-rf_coin is-dust" aria-hidden="true">Đ</span>
                    <span class="fub-rf_txt"><b>Pay with ĐUST</b><span x-text="fmtDust(rf.amount) + ' from your Solana wallet'"></span>
                        <small>One Solana transaction (FUB refill_tank), checked and simulated first.</small>
                        <small id="fub-rf-dust-note" class="warn" x-show="!rfOpts().dustOk" x-text="rfOpts().dustReason"></small></span>
                </label>
            </div>
            <p class="fub-rf_note" x-show="rf.note" x-text="rf.note" role="status" data-fub="refill-note"></p>
            <p class="fub-rf_error" x-show="rf.error" role="alert" data-fub="refill-error"><span x-text="rf.error"></span> <a class="isl-link" x-show="explorerTx(rf.sig)" :href="explorerTx(rf.sig)" target="_blank" rel="noopener">transaction</a> <button type="button" class="isl-link" x-show="rf.sig" @click="aCreditAgain()">Credit again</button></p>
            <p class="fub-rf_busy" x-show="rf.busy" role="status"><i class="led" aria-hidden="true"></i><span x-text="rf.busy"></span></p>
            <div class="fub-modal_actions">
                <button type="button" class="fub-btn alt" @click="rfClose()" :disabled="rf.plan === 'signing'" data-fub="refill-cancel">Cancel</button>
                <button type="button" class="fub-vm-refill" @click="rfPay()" :disabled="!rfCanPay()" data-fub="refill-pay" x-text="rfPayLabel()"></button>
            </div>
        </div>
    </div>
    </template>
    @include('solfub.partials.wallet')
    <div class="fub-busy" x-show="busy || walletBusy" x-text="busy || walletBusy" x-cloak role="status"></div>
</section>
</x-guest-layout>
