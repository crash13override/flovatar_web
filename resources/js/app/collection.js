import Alpine from "alpinejs";
import {chainData} from './chain-data';
import {fitCounts} from './fit-count.mjs';
import {claimEntries, planClaimChunks, legacyRounds, listedSummary, totalFlobits, flowCheck, flowToAdd} from './claim-plan.mjs';

/*
 * Big wallets (admin 22,683 Flobits; 0xef43… 2,495): every grid was rendered in full (all tabs are x-show, so the hidden
 * Flobit grid still built 22k cards), each list function re-filtered/re-sorted the whole reactive array on every call
 * and template lookups were linear scans inside the sort comparator -> ~2 min frozen page. Now: O(1) template lookups,
 * memoised filter/sort results (recomputed only when data or a filter changes) and pages of PAGE_SIZE cards per grid.
 */
const PAGE_SIZE = 100;
const memo = new Map();
function memoized(name, key, fn){
    const hit = memo.get(name);
    if(hit && hit.key === key){
        return hit.value;
    }
    const value = fn();
    memo.set(name, {key: key, value: value});
    return value;
}
let templateMapSource = null;
let templateMap = new Map();
function templateByFlowId(templates, id){
    const raw = Alpine.raw(templates);
    if(raw !== templateMapSource){
        templateMapSource = raw;
        templateMap = new Map();
        _.each(raw, t => { templateMap.set(parseInt(t.flow_id, 10), t); });
    }
    return templateMap.get(parseInt(id, 10));
}

// chainData: the Solana host's collection page adds its chain mixin (resources/js/sol-collection); Flow = this object as is
chainData('collectionData', (address, addressName, templates, dustEnabled, dustPerDayScore) => ({
    templates: templates,
    address: address,
    addressName: addressName,
    dustEnabled: dustEnabled,
    dustPerDayScore: dustPerDayScore,
    // Laravel session login (needed for Sportvatar pack codes); set from /login/nonce
    serverAuthenticated: !!(window.serverAuth && window.serverAuth.authenticated),
    flovatars: [],
    flovatarIds: [],
    components: [],
    flovatarSales: [],
    flobots: [],
    flobotSales: [],
    collectibles: [],
    packs: [],
    // Pack Rewind (testnet, window.PACK_REWIND): testnet pack ids aren't in the mainnet id ranges, so the type/art come
    // from /api/pack-rewind/owned; Sportvatar rewind packs are listed in the same Packs tab.
    rewindPacks: {},
    sportPacks: [],
    // template id of the user's own Spark / Boosters (the hardcoded ids below are mainnet's; testnet re-minted them)
    boostTpl: {},
    claimables: {},
    // batched Flobit claim in progress / last result (window.claimFlobitsInBatches events)
    claimRun: {kind: '', active: false, done: 0, total: 0, flobits: 0, failed: false, finished: false},
    // FLOW balance + storage used of the collection owner's wallet (window.getFlowStorage): the claim planner sizes the
    // batches so each one's maximum network fee fits; flowFailure = a claim failed Flow's storage check (how much to add)
    flowWallet: null,
    flowFailure: null,
    flowAddressCopied: false,
    componentsTemp: [],
    componentSalesTemp: [],
    showPackAnimation: false,
    showAirdropPackAnimation: false,
    showPackOpening: false,
    showAirdropPackOpening: false,
    fadePackOpening: false,
    fadeAirdropPackOpening: false,
    selectedPackType: null,
    groupSpark: true,
    groupBoosterRare: true,
    groupBoosterEpic: true,
    groupBoosterLegendary: true,
    groupFlobits: {},
    groupTerraKit: {},
    sparkCount: 0,
    rareCount: 0,
    epicCount: 0,
    legendaryCount: 0,
    sparkSaleCount: 0,
    rareSaleCount: 0,
    epicSaleCount: 0,
    legendarySaleCount: 0,
    flobitsCount: {},
    flobitsSaleCount: {},
    upgradeFlobitsStarted: false,
    // Flobit Upgrader v2 (Flow): commit -> "revealing" -> result; pending = this wallet's unrevealed upgrades
    flowUpg: {state: '', request: null, result: null, pending: [], enabled: true, polls: 0, polling: false},
    showPackModal: false,
    fadePackCompleted: false,
    hidePackOpenBtn: false,
    showAirdropPackModal: false,
    fadeAirdropPackCompleted: false,
    hideAirdropPackOpenBtn: false,
    selectedPackToOpen: null,
    componentsPackTemp: [],
    packNewComponents: [],
    collectionFlovatarFailed: false,
    loadingFlovatarFromIdsStarted: false,
    showTerraKit: false,
    showDustPack: false,
    dustPackWrapperClass: '',
    showGenesis: null,      // 'standard' | 'deluxe' while a Genesis pack is in the open modal
    genesisOpening: false,
    activeTab: 'flovatar',
    burnList: Alpine.$persist([]),
    burnRarity: Alpine.$persist(null),
    showMixedRarityModal: false,
    showAirdropModal: false,
    showUpgradeFlobitModal: false,
    showUpgradeFlobitModalComplete: false,
    nextPage: 1,
    minMint: null,
    maxMint: null,
    sortBy: 'datenew',
    searchRarity: 'all',
    searchCat: 'all',
    searchCat2: 'all',
    searchTemplate: 'all',
    showFilterPanel: false,
    sendDustAmount: 0.0,
    sendDustAddress: '',
    sportpacks: [],
    // pagination + text search for the grids (PAGE_SIZE cards per page)
    pages: {flovatar: 1, flobot: 1, collectible: 1, spark: 1, flobit: 1, terrakit: 1},
    pageSize: PAGE_SIZE,
    searchText: '',
    dataVersion: 0,
    init(){
        let self = this;
        // ĐUST counters in the header stay on one line: the font shrinks for big numbers (fit-count.mjs)
        this.$nextTick(() => fitCounts(self.$el.querySelector('.info-box'), '.count'));
        // Flobit Upgrader v2 (Flow host only; the Solana host has its own upgrade steps)
        window.addEventListener('flobits-upgrade-committed', (e) => self.flowUpgCommitted(e.detail || {}));
        window.addEventListener('flobits-upgrade-revealed', (e) => self.flowUpgRevealed(e.detail || {}));
        window.addEventListener('flobits-upgrade-reveal-failed', () => self.flowUpgRevealFailed());
        window.addEventListener('user-loaded', () => setTimeout(() => self.flowUpgRefresh(), 500));
        setTimeout(() => self.flowUpgRefresh(), 2500);
        ['searchRarity', 'searchCat', 'searchCat2', 'searchTemplate', 'minMint', 'maxMint', 'sortBy', 'searchText'].forEach(prop => {
            this.$watch(prop, () => { self.resetPages(); });
        });
        this.$watch('showPackModal', () => {
            if(!self.showPackModal){
                self.showGenesis = null;
                self.genesisOpening = false;
                self.showPackAnimation = false;
                self.showPackOpening = false;
                self.fadePackOpening = false;
                self.selectedPackType = null;
                self.selectedPackToOpen = null;
                self.componentsPackTemp = [];
                self.packNewComponents = [];
                self.fadePackCompleted = false;
                self.hidePackOpenBtn = false;
            }
        });
        this.$watch('showAirdropModal', () => {
            if(!self.showPackModal){
                self.showPackAnimation = false;
                self.showPackOpening = false;
                self.fadePackOpening = false;
                self.selectedPackType = null;
                self.selectedPackToOpen = null;
                self.componentsPackTemp = [];
                self.packNewComponents = [];
                self.fadePackCompleted = false;
                self.hidePackOpenBtn = false;
            }
            if(!self.showAirdropModal && !self.claimRun.active && self.claimRun.kind != 'child'){
                self.claimRun = {kind: '', active: false, done: 0, total: 0, flobits: 0, failed: false, finished: false};
            }
        });
        this.$watch('showUpgradeFlobitModal', () => {
            self.upgradeFlobitsStarted = false;
        });



        this.$watch('activeTab', () => {
            this.$nextTick(() =>{
                let self = this;
                if(window.collectionFrameSlider){
                    window.collectionFrameSlider.reload();
                }
                this.resetFilterParams();
                setTimeout(function(){
                    if(window.collectionFrameSlider){
                        window.collectionFrameSlider.reload();
                    }
                    self.resetFilterParams();
                },500);
            });
        });
        this.$nextTick(() =>{
            if(window.collectionFrameSlider){
                window.collectionFrameSlider.reload();
            }
            this.resetFilterParams();
        });
    },

    hasParentAccount(){
        return this.claimables && this.claimables.ownerAddress;
    },
    parentAddress(){
        return this.claimables && this.claimables.ownerAddress ? this.claimables.ownerAddress : '';
    },
    loadSportpacks(packs){
        this.sportpacks = packs;
    },
    resetFilterParams(){
        this.sortBy = this.activeTab == 'flobit' ? 'namelow' : 'datenew';
        this.searchRarity = 'all';
        this.searchCat = 'all';
        this.searchCat2 = 'all';
        this.searchTemplate = 'all';
        this.showFilterPanel = false;
        this.minMint = null;
        this.maxMint = null;
        this.searchText = '';
        this.resetPages();
    },
    resetPages(){
        _.each(_.keys(this.pages), key => { if(this.pages[key] != 1){ this.pages[key] = 1; } });
    },
    // cache key of everything the list filters read (reading the props here also registers them as Alpine dependencies)
    filterKey(){
        return [this.dataVersion, this.flovatars.length, this.flovatarSales.length, this.flobots.length, this.flobotSales.length,
            this.collectibles.length, this.searchRarity, this.searchCat, this.searchCat2, this.searchTemplate, this.minMint, this.maxMint,
            this.sortBy, this.searchText, this.activeTab, this.groupSpark, this.groupBoosterRare, this.groupBoosterEpic,
            this.groupBoosterLegendary, JSON.stringify(this.groupFlobits), JSON.stringify(this.groupTerraKit)].join('|');
    },
    matchesText(item){
        let q = (this.searchText || '').trim().toLowerCase();
        if(!q){
            return true;
        }
        let meta = (item && item.metadata && item.metadata.category) ? item.metadata : item;
        let name = item && item.name ? item.name : (meta && meta.name ? meta.name : '');
        let tpl = meta && meta.templateId ? this.getTemplateById(meta.templateId) : null;
        let hay = [name, tpl ? tpl.name : '', meta ? meta.category : '', item && item.id != null ? '#'+item.id : '', meta && meta.mint != null ? '#'+meta.mint : ''].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
    },
    fullList(tab){
        switch(tab){
            case 'flovatar': return this.filteredFlovatars();
            case 'flobot': return this.filteredFlobots();
            case 'collectible': return this.filteredCollectibles();
            case 'spark': return this.filteredSparkBooster();
            case 'flobit': return this.filteredFlobits();
            case 'terrakit': return this.filteredTerrakit();
        }
        return [];
    },
    pageCount(tab){
        return Math.max(1, Math.ceil(this.fullList(tab).length / this.pageSize));
    },
    currentPage(tab){
        return Math.min(Math.max(1, this.pages[tab] || 1), this.pageCount(tab));
    },
    paged(tab){
        let list = this.fullList(tab);
        let page = Math.min(Math.max(1, this.pages[tab] || 1), Math.max(1, Math.ceil(list.length / this.pageSize)));
        return list.slice((page - 1) * this.pageSize, page * this.pageSize);
    },
    setPage(tab, page, el){
        this.pages[tab] = Math.min(Math.max(1, page), this.pageCount(tab));
        if(el && el.closest){
            let grid = el.closest('[data-grid]');
            if(grid && grid.getBoundingClientRect().top < 0){
                grid.scrollIntoView({block: 'start'});
            }
        }
    },
    flobitUpgraded(){
        this.burnList = [];
        this.burnRarity = null;
        this.showUpgradeFlobitModalComplete = true;

        this.refreshClaimables();
    },
    flowUpgActive(){
        return !window.SOL_SITE && typeof window.upgraderStatus === 'function' && this.isCollectionOwner();
    },
    async flowUpgRefresh(){
        if(!this.flowUpgActive()){
            return null;
        }
        try {
            const st = await window.upgraderStatus(this.address);
            this.flowUpg.enabled = !!st.enabled;
            this.flowUpg.pending = st.pending || [];
            const mine = this.flowUpg.request ? '' + this.flowUpg.request.requestId : null;
            _.each(st.results || {}, (r, id) => {
                if(mine && id == mine){
                    this.flowUpgShowResult(r);
                } else {
                    window.upgraderForget(this.address, id);
                }
            });
            return st;
        } catch(e){
            // status unreadable (e.g. the live contract is still Upgrader v1, which has no queue): never offer a v2
            // commit that the contract would reject; the next refresh re-enables it
            this.flowUpg.enabled = false;
            return null;
        }
    },
    flowUpgCommitted(detail){
        this.burnList = [];
        this.burnRarity = null;
        this.flowUpg.request = detail.request;
        this.flowUpg.result = null;
        this.flowUpg.state = 'revealing';
        this.showUpgradeFlobitModal = true;
        this.showUpgradeFlobitModalComplete = true;
        this.refreshClaimables();
        // step 2 right away (a second, free-to-refuse wallet prompt): if it is refused the site's revealer or the
        // "Reveal my Flobit" button finishes it; the outcome was fixed by the commit either way
        window.revealFlobitUpgrades();
        this.flowUpgPoll(true);
    },
    flowUpgRevealed(detail){
        const mine = this.flowUpg.request ? '' + this.flowUpg.request.requestId : null;
        const hit = _.find(detail.revealed || [], r => '' + r.requestId == mine);
        const refund = _.find(detail.refunded || [], r => '' + r.requestId == mine);
        if(hit){
            this.flowUpgShowResult({newId: hit.newId, rarity: hit.rarity, refunded: false});
        } else if(refund){
            this.flowUpgShowResult({newId: null, refunded: true});
        } else if(mine){
            // earlier upgrades in the queue were revealed first: ours is next
            this.flowUpg.state = 'ready';
            this.flowUpgPoll(true);
        }
    },
    flowUpgRevealFailed(){
        if(this.flowUpg.state == 'revealing'){
            this.flowUpg.state = 'ready';
        }
    },
    flowUpgPoll(reset){
        if(reset){
            this.flowUpg.polls = 0;
        }
        if(this.flowUpg.polling){
            return;
        }
        this.flowUpg.polling = true;
        const tick = async () => {
            this.flowUpg.polls++;
            await this.flowUpgRefresh();
            if(this.flowUpg.state == 'done' || this.flowUpg.state == 'refunded' || !this.flowUpg.request || this.flowUpg.polls > 60){
                this.flowUpg.polling = false;
                return;
            }
            setTimeout(tick, 4000);
        };
        setTimeout(tick, 3000);
    },
    async flowUpgShowResult(r){
        if(this.flowUpg.state == 'done' || this.flowUpg.state == 'refunded'){
            return;
        }
        const req = this.flowUpg.request;
        if(req){
            window.upgraderForget(this.address, '' + req.requestId);
        }
        if(r.refunded){
            this.flowUpg.state = 'refunded';
            this.refreshClaimables();
            return;
        }
        let result = {id: '' + r.newId, rarity: r.rarity || '', templateId: null, name: ''};
        try {
            const res = await window.axios.get('/api/v2/components/' + r.newId + '/data');
            const item = res && res.data ? (res.data.item || res.data) : null;
            if(item){
                result.templateId = item.templateId || null;
                result.name = item.name || '';
                result.rarity = item.rarity || result.rarity;
            }
        } catch(e){ /* not indexed yet: show the id and rarity */ }
        this.flowUpg.result = result;
        this.flowUpg.state = 'done';
        this.refreshClaimables();
    },
    flowUpgReveal(){
        this.flowUpg.state = 'revealing';
        window.revealFlobitUpgrades();
        this.flowUpgPoll(true);
    },
    flowUpgResume(){
        const p = this.flowUpg.pending[0];
        if(!p){
            return;
        }
        window.upgraderRemember(this.address, '' + p.requestId);
        this.flowUpg.request = p;
        this.flowUpg.result = null;
        this.flowUpg.state = 'ready';
        this.showUpgradeFlobitModal = true;
        this.showUpgradeFlobitModalComplete = true;
        this.flowUpgPoll(true);
    },
    flowUpgClose(){
        this.showUpgradeFlobitModal = false;
        this.showUpgradeFlobitModalComplete = false;
        this.flowUpg.state = '';
        this.flowUpg.request = null;
        this.flowUpg.result = null;
        this.flowUpgRefresh();
    },
    refreshClaimables(){
        if(this.address) {
            window.getClaimables(this.address);
        } else if(this.addressName){
            window.getClaimablesByName(this.addressName);
        }
    },
    totalResults(){
        if(this.activeTab == 'flovatar'){
            return this.filteredFlovatars().length;
        } else if(this.activeTab == 'flobot'){
            return this.filteredFlobots().length;
        } else if(this.activeTab == 'flobit'){
            return this.filteredFlobitsUngrouped().length;
        } else if(this.activeTab == 'collectible'){
            return this.filteredCollectibles().length;
        }
    },
    upgradeFlobits(){
        let idArr = _.map(this.burnList, item => {
            return item.id;
        });

        this.upgradeFlobitsStarted = true;

        window.upgradeFlobits(idArr);
    },
    filteredFlovatars(){
        return memoized('flovatar', this.filterKey(), () => this.computeFilteredFlovatars());
    },
    computeFilteredFlovatars(){
        if(!this.flovatarsCombined()){
            return [];
        }
        let self = this;
        let filtered = _.filter(this.flovatarsCombined(), item => {
            let check = self.matchesText(item);
            if(self.searchRarity != 'all' && self.searchRarity != self.getRarityText(item)){
                check = false;
            }
            if(self.searchTemplate != 'all'){
                let templateIds = self.getFlovatarTemplateIds(item);
                if(templateIds[self.searchCat] != self.searchTemplate){
                    check = false;
                }
            }
            if(self.minMint && item.id < self.minMint){
                check = false;
            }
            if(self.maxMint && item.id > self.maxMint){
                check = false;
            }
            return check;
        });

        return filtered.sort(function(l,r){
            return self.sortResultFunction(self, l, r);
        });
    },
    filteredFlobots(){
        return memoized('flobot', this.filterKey(), () => this.computeFilteredFlobots());
    },
    computeFilteredFlobots(){
        if(!this.flobotsCombined()){
            return [];
        }
        let self = this;

        let filtered = _.filter(this.flobotsCombined(), item => {
            let check = self.matchesText(item);
            if(self.searchRarity != 'all' && self.searchRarity != item.metadata.rarity){
                check = false;
            }
            if(self.searchTemplate != 'all'){
                let templateIds = item.metadata.components;
                if(templateIds[self.searchCat] != self.searchTemplate){
                    check = false;
                }
            }
            if(self.minMint && item.id < self.minMint){
                check = false;
            }
            if(self.maxMint && item.id > self.maxMint){
                check = false;
            }
            return check;
        });

        return filtered.sort(function(l,r){
            return self.sortResultFunction(self, l, r);
        });
    },
    filteredSparkBooster(){
        let self = this;
        return memoized('spark', this.filterKey(), () => _.filter(Alpine.raw(this.componentsSparkBooster()), item => {
            return !self.groupComponent(item) && self.matchesText(item);
        }));
    },
    filteredTerrakit(){
        let self = this;
        return memoized('terrakit', this.filterKey(), () => _.filter(Alpine.raw(this.componentsTerraKit()), item => {
            return !self.groupComponent(item) && self.matchesText(item);
        }));
    },
    filteredFlobits(){
        return memoized('flobit', this.filterKey(), () => this.computeFilteredFlobits());
    },
    computeFilteredFlobits(){
        let allFlobits = this.componentsFlobit() ? Alpine.raw(this.componentsFlobit()) : [];
        let self = this;

        allFlobits = allFlobits.concat(this.componentsStackedFlobit());

        let filtered = _.filter(allFlobits, item => {
            let check = self.matchesText(item);
            let meta = (item.price) ? item.metadata : item;
            if(self.searchRarity != 'all' && self.searchRarity != meta.rarity){
                check = false;
            }
            if(self.searchCat != 'all' && self.searchCat != meta.category){
                check = false;
            }
            if(self.searchTemplate != 'all' && self.searchTemplate != meta.templateId){
                check = false;
            }
            if(!item.count){
                if(self.minMint && item.mint < self.minMint){
                    check = false;
                }
                if(self.maxMint && item.mint > self.maxMint){
                    check = false;
                }
                if(self.groupComponent(item)){
                    check = false;
                }
            } else {
                if(!self.groupComponent(item)){
                    check = false;
                }
            }
            if(!(item.id || item.name)){
                check = false;
            }
            return check;
        });

        return filtered.sort(function(l,r){
            return self.sortResultFunction(self, l, r);
        });
    },
    filteredFlobitsUngrouped(){
        return memoized('flobitUngrouped', this.filterKey(), () => this.computeFilteredFlobitsUngrouped());
    },
    computeFilteredFlobitsUngrouped(){
        let allFlobits = this.componentsFlobit() ? Alpine.raw(this.componentsFlobit()) : [];
        let self = this;

        let filtered = _.filter(allFlobits, item => {
            let meta = (item.metadata && item.metadata.category) ? item.metadata : item;
            let check = self.matchesText(item);
            if(self.searchRarity != 'all' && self.searchRarity != item.rarity){
                check = false;
            }
            if(self.searchCat != 'all' && self.searchCat != item.category){
                check = false;
            }
            if(self.searchTemplate != 'all' && self.searchTemplate != item.templateId){
                check = false;
            }
            if(self.minMint && item.mint < self.minMint){
                check = false;
            }
            if(self.maxMint && item.mint > self.maxMint){
                check = false;
            }
            return check;
        });

        return filtered.sort(function(l,r){
            return self.sortResultFunction(self, l, r);
        });
    },
    filteredCollectibles(){
        let self = this;
        return memoized('collectible', this.filterKey(), () => _.filter(this.collectibles, item => self.matchesText(item)));
    },
    sortResultFunction(self, l,r){
        let lId = parseInt(l.id, 10);
        let rId = parseInt(r.id, 10);
        if(self.sortBy == 'datenew'){
            return (lId > rId) ? -1 : ((lId < rId) ? 1 : 0);
        } else if(self.sortBy == 'dateold'){
            return (lId < rId) ? -1 : ((lId > rId) ? 1 : 0);
        } else if(self.sortBy == 'namelow' || self.sortBy == 'namehigh'){
            let lName = l.name ? l.name : self.getComponentName(l);
            let rName = r.name ? r.name : self.getComponentName(r);

            if(self.sortBy == 'namelow'){
                return (lName < rName) ? -1 : ((lName > rName) ? 1 : 0);
            } else {
                return (lName > rName) ? -1 : ((lName < rName) ? 1 : 0);
            }
        } else if(self.sortBy == 'raritylow' || self.sortBy == 'rarityhigh'){
            let rarityL = 0;
            let rarityR = 0;
            if(self.activeTab == 'flobot' || self.activeTab == 'flobit'){
                let rarityArr = {
                    'common': 0,
                    'rare': 1,
                    'epic': 2,
                    'legendary': 3
                }
                let rarityTempL = self.activeTab == 'flobot' ? l.metadata.rarity : l.rarity;
                let rarityTempR = self.activeTab == 'flobot' ? r.metadata.rarity : r.rarity;
                rarityL = rarityArr[rarityTempL];
                rarityR = rarityArr[rarityTempR];
            } else {
                rarityL = parseFloat(window.getRarityScore(l));
                rarityR = parseFloat(window.getRarityScore(r));
            }
            let returnVal = 0;
            if(self.sortBy == 'raritylow'){
                returnVal = (rarityL < rarityR) ? -1 : ((rarityL > rarityR) ? 1 : 0);
            } else {
                returnVal = (rarityL > rarityR) ? -1 : ((rarityL < rarityR) ? 1 : 0);
            }
            if(returnVal == 0){
                let lName = l.name ? l.name : self.getComponentName(l);
                let rName = r.name ? r.name : self.getComponentName(r);
                returnVal = (lName < rName) ? -1 : ((lName > rName) ? 1 : 0);
            }
            return returnVal;
        }
    },
    getFlovatarTemplateIds(flovatar){
        let meta = flovatar.metadata;
        if(meta && meta.combination){
            let arr = window.signatureToArray(meta.combination);
            arr.hat = meta.hatId;
            arr.eyeglasses = meta.eyeglassesId;
            arr.accessory = meta.accessoryId;
            arr.background = meta.backgroundId;
            return arr;
        } else {
            return [];
        }
    },
    showGroupedFlobit(templateId){
        let result = _.find(this.filteredFlobits(), item => {
            return item.templateId == templateId;
        });

        return result && this.groupFlobits[templateId] ? true : false;
    },
    getSearchParams(){
        let params = {
            rarity: this.searchRarity,
            sortby: this.sortBy,
            mintmin: this.minMint,
            mintmax: this.maxMint,
            page: this.nextPage,
            category: this.searchCat,
            template: this.searchTemplate
        };
        let hashParams = this.getHashParams(params);

        if(Object.keys(hashParams).length > 0 || window.location.hash){
            window.writeHashParams(hashParams);
        }
        return params;
    },
    getHashParams(params){
        let hashParams = {};
        if(params.rarity != 'all'){
            hashParams.rarity = params.rarity;
        }
        if(params.sortby != 'datenew'){
            hashParams.sortby = params.sortby;
        }
        if(params.mintmin != null){
            hashParams.mintmin = params.mintmin;
        }
        if(params.mintmax != null){
            hashParams.mintmax = params.mintmax;
        }
        if(params.category != 'all' && params.template != 'all'){
            hashParams.category = params.category;
            hashParams.template = params.template;
        }
        return hashParams;
    },
    getFiltersCount() {
        let params = this.getSearchParams();
        params.sortby = 'datenew';
        params.page = 1;
        let hashParams = this.getHashParams(params);
        return Object.keys(hashParams).length;
    },
    getMintRange() {
        let output = '';
        if(this.minMint && this.maxMint){
            output = this.minMint + ' - ' + this.maxMint;
        } else if(this.minMint){
            output = this.minMint + ' - ∞';
        } else if(this.maxMint){
            output = '0 - ' + this.maxMint;
        } else {
            return '';
        }

        return output;
    },
    filteredTemplates(){
        if(this.searchCat != 'all'){
            return _.filter(this.templates, (template) => {
                return template.category == this.searchCat;
            }).sort(function(l,r){
                return (l.name > r.name) ? 1 : ((l.name < r.name) ? -1 : 0);
            });
        }
        return {};
    },
    getTemplateName(templateId){
        if(templateId == 'all' || !templateId){
            return '';
        }
        let template = _.find(this.templates, (template) => {
            return template.flow_id == parseInt(templateId, 10);
        });
        return template ? template.name : '';
    },
    flovatarsCombined(){
        return this.flovatars.concat(this.flovatarSales);
    },
    flobotsCombined(){
        return this.flobots.concat(this.flobotSales);
    },
    emptyBurnListItems(){
        let arr = [];
        for(let i = 0; i < 10 - this.burnList.length; i++){
            arr.push(i);
        }
        return arr;
    },
    burnListComponents(){
        return [];
    },
    flovatarCountTotal(){
        return this.flovatars.length + this.flovatarSales.length;
    },
    flobotCountTotal(){
        return this.flobots.length + this.flobotSales.length;
    },
    collectibleCountTotal(){
        return this.collectibles.length;
    },
    terrakitCountTotal(){
        return this.componentsTerraKit().length;
    },
    flobitCountTotal(){
        return this.componentsFlobit().length;
    },
    sparkCountTotal(){
        return this.componentsSparkBooster().length;
    },
    packCountTotal(){
        return this.packs.length + this.sportPacks.length;
    },
    tplImg(kind, fallback){
        return '/api/image/template/' + (this.boostTpl[kind] || fallback);
    },
    async loadRewindPacks(){
        if(!window.PACK_REWIND || !this.address){ return; }
        try {
            const r = await window.axios.get('/api/pack-rewind/owned', {params: {address: this.address}});
            const map = {};
            _.each(r.data.flovatar || [], (p) => { if(p.series){ map[String(p.packId)] = p; } });
            this.rewindPacks = map;
            this.sportPacks = r.data.sportvatar || [];
        } catch (e) {
            console.warn('pack-rewind owned packs failed', e);
        }
    },
    // standard | deluxe | flobits | terrakit | dustpack
    packType(pack){
        const rw = this.rewindPacks[String(pack)];
        if(rw){
            return {'genesis-standard': 'standard', 'genesis-deluxe': 'deluxe', 'flobit-s2': 'flobits', 'terrakit': 'terrakit', 'dust-flobit': 'dustpack'}[rw.series] || 'standard';
        }
        return (pack > 6800) ? ((pack>9799) ? ((pack>10799) ? ((pack>15799 || pack>15689) ? 'dustpack' : 'terrakit') : 'flobits') : 'deluxe') : 'standard';
    },
    packArt(pack){
        return {standard: '/images/pack-standard.png', deluxe: '/images/pack-deluxe.png', flobits: '/images/pack_flobits_loop_square.svg', terrakit: '/images/pack-terrakit.svg', dustpack: '/images/pack-dust.svg'}[this.packType(pack)];
    },
    packLabel(pack){
        return {standard: 'Standard', deluxe: 'Deluxe', flobits: 'Flobits S2', terrakit: 'TerraKit', dustpack: 'Dust Flobits'}[this.packType(pack)];
    },
    packClass(pack){
        return {standard: 'rare', deluxe: 'legendary', flobits: 'epic', terrakit: 'rare', dustpack: 'rare'}[this.packType(pack)];
    },
    sportPackClass(p){
        const s = p.series || '';
        return s.endsWith('legendary') ? 'legendary' : (s.endsWith('epic') ? 'epic' : (s.endsWith('rare') ? 'rare' : ''));
    },
    sportPackUrl(p){
        return '/pack-rewind?open=sportvatar-' + p.packId;
    },
    componentsSparkBooster(){
        return memoized('componentsSparkBooster', this.dataVersion + '|' + this.components.length, () => _.filter(Alpine.raw(this.components), function(component){
            let item = (component.metadata) ? component.metadata : component;
            return item.category == 'spark' || item.category == 'boost';
        }));
    },
    groupComponent(component){
        let item = (component.metadata) ? component.metadata : component;

        if(item.category == 'spark' || item.category == 'boost'){
            return this.groupCategory(item.category, item.rarity);
        } else if(item.category == 'land' || item.category == 'flobotkit' || item.category == 'fub'){
            return this.groupTerraKit[item.templateId] && this.groupTerraKit[item.templateId] === true && this.flobitsCount[item.templateId] && this.flobitsCount[item.templateId] > 1;
        } else {
            return this.groupFlobits[item.templateId] && this.groupFlobits[item.templateId] === true && this.flobitsCount[item.templateId] && this.flobitsCount[item.templateId] > 1;
        }
    },
    groupCategory(category, rarity){
        if(category == 'spark'){
            return this.groupSpark && this.sparkCount > 1;
        } else if(category == 'boost' && rarity == 'rare'){
            return this.groupBoosterRare && this.rareCount > 1;
        } else if(category == 'boost' && rarity == 'epic'){
            return this.groupBoosterEpic && this.epicCount > 1;
        } else if(category == 'boost' && rarity == 'legendary'){
            return this.groupBoosterLegendary && this.legendaryCount > 1;
        } else {
            return false;
        }
    },
    showBodyOutline(component){
        let item = (component.metadata) ? component.metadata : component;
        return item.category !='spark' && item.category != 'boost'  && item.category != 'land' && item.category != 'fub' && item.category != 'flobotkit';
    },
    loadClaimables(data){
        this.claimables = data;
        this.refreshFlowWallet();
    },
    refreshFlowWallet(){
        // read before the claim (not on click: an await before fcl.mutate can make the wallet popup lose the user gesture)
        if(!this.address || !window.getFlowStorage || !this.isCollectionOwner() || this.isDapperWallet()){
            return Promise.resolve(null);
        }
        const address = this.address;
        return window.getFlowStorage(address).then((d) => {
            if(d && address == this.address){
                this.flowWallet = d;
                // FLOW was added since a failed claim: drop the failure notice (the pre-claim hint takes over)
                const f = this.flowFailure;
                if(f && f.isPayer && f.balance !== undefined && parseFloat(d.balance) > f.balance + 1e-9){
                    this.flowFailure = null;
                }
            }
            return d;
        });
    },
    flowStateForPlan(){
        if(!this.flowWallet){
            return null;
        }
        return {balance: this.flowWallet.balance, storageUsed: this.flowWallet.storageUsed,
            hasCollection: !(this.claimables && this.claimables.hasComponentCollection === false)};
    },
    loadCollections(data){
        //console.log(data);
        this.flovatars = data.flovatars; this.dataVersion++;
        this.flovatarSales = data.flovatarSales; this.dataVersion++;
        this.packs = data.packs;
        this.componentsTemp = data.components;
        this.componentSalesTemp = data.componentSales;
        if(this.address == ''){
            this.address = data.address;
        }
        this.loadComponents();
        this.loadRewindPacks();
    },
    flovatarDust(){
        let commDust = this.claimables.flovatarCommunityDust ? this.claimables.flovatarCommunityDust : 0.0
        let flovDust = this.claimables.flovatarDust ? this.claimables.flovatarDust : 0.0;
        return commDust + flovDust;
    },
    sendDust(){
        window.sendDustToAddress(this.sendDustAmount, this.sendDustAddress);
    },
    claimAllDustWithIds(){
        if(this.claimables && this.claimables.flovatarsWithDust && this.claimables.flovatarsWithDust.length > 0) {
            //console.log('claiming dust for 40 flovatars');
            //console.log(this.claimables.flovatarsWithDust.slice(0, 40));
            window.claimAllDustByIds(this.claimables.flovatarsWithDust.slice(0, 30));
        } else {
            window.claimAllDust();
        }
    },
    claimAllChildDustWithIds(){
        if(this.claimables && this.claimables.childFlovatarsWithDust && this.claimables.childFlovatarsWithDust.length > 0 && this.claimables.childFlovatarsWithDustAddress && this.claimables.childFlovatarsWithDustAddress.length > 0) {
            //console.log('claiming dust for 40 flovatars');
            //console.log(this.claimables.flovatarsWithDust.slice(0, 40));
            window.claimAllChildDustByIds(this.claimables.childFlovatarsWithDust.slice(0, 30), this.claimables.childFlovatarsWithDustAddress.slice(0, 30));
        }
    },
    hasChildAccounts(){
        return this.claimables && this.claimables.childAddresses && this.claimables.childAddresses.length > 0;
    },
    childAddresses(){
        return this.claimables && this.claimables.childAddresses ? this.claimables.childAddresses : [];
    },
    currentAddressCollection(){
        return this.user ? this.user.addr : null;
    },
    airdropDust(){
        let totalDust = 0.0;
        if(this.claimables.flovatarDust){
            totalDust += this.claimables.flovatarDust;
        }
        if(this.claimables.walletDust){
            totalDust += this.claimables.walletDust;
        }
        return totalDust;
    },
    totalDust(){
        return this.flovatarDust() + this.airdropDust();
    },
    totalDustFormatted(){
        return window.formatPrice(this.totalDust());
    },
    flovatarDustPerDay(flovatar){
        return parseFloat((3 + parseFloat(window.getRarityScore(flovatar))) * this.dustPerDayScore);
    },
    dailyDust(){
        let total = 0.0;
        let self = this;
        _.each(this.flovatarsCombined(), flovatar => {
            total += self.flovatarDustPerDay(flovatar);
        });
        return total;
    },
    dailyDustFormatted(){
        return window.formatPrice(this.dailyDust());
    },
    airdropFlobits(){
        let totalFlobits = 0;
        if(this.claimables.flovatarComponents){
            totalFlobits += this.claimables.flovatarComponents.length;
        }
        if(this.claimables.walletComponents){
            totalFlobits += this.claimables.walletComponents.length;
        }
        return totalFlobits;
    },
    loadCollectionsPack(data){
        this.packs = data.packs;
        if(this.address == ''){
            this.address = data.address;
        }
        this.loadRewindPacks();
    },
    loadCollectionsFlovatar(data){
        this.flovatars = data.flovatars; this.dataVersion++;
        if(this.address == ''){
            this.address = data.address;
        }
    },
    loadCollectionsFlovatarSale(data){
        this.flovatarSales = data.flovatarSales; this.dataVersion++;
        if(this.address == ''){
            this.address = data.address;
        }
    },
    loadCollectionsFlobot(data){
        this.flobots = data.flobots; this.dataVersion++;
        if(this.address == ''){
            this.address = data.address;
        }
    },
    loadCollectionsFlobotSale(data){
        this.flobotSales = data.flobotSales; this.dataVersion++;
        if(this.address == ''){
            this.address = data.address;
        }
    },
    loadCollectionsCollectible(data){
        this.collectibles = data.collectibles; this.dataVersion++;
        //console.log(this.collectibles);
        if(this.address == ''){
            this.address = data.address;
        }
    },
    loadCollectionsComponent(data){
        this.componentsTemp = data.components;
        if(this.address == ''){
            this.address = data.address;
        }

        if(this.showPackOpening){

            let self = this;
            self.fadePackOpening = true;
            this.packNewComponents = _.filter(this.componentsTemp, (item) => {
                let check = _.find(self.componentsPackTemp, (item2) =>{
                    return item2.id == item.id;
                });
                return !check;
            });

            if(this.showGenesis && this.genesisOpening){ this.loadComponents(); return; }  // already playing
            if(this.showGenesis){
                // 2021 opening animation (7.2 s), then the usual fade to the pack contents
                self.fadePackOpening = false;
                self.genesisOpening = true;
                this.$nextTick(() => {
                    const v = this.$refs.genesisOpen;
                    if(v){ v.currentTime = 0; v.play().catch(() => null); }
                });
                setTimeout(function(){ self.fadePackOpening = true; }, 4700);
                setTimeout(function(){ self.fadePackCompleted = true; }, 7000);
                this.loadComponents();
                return;
            }
            if(this.showTerraKit){
                document.getElementById("front_panel_pulse").classList.add('hide')

                document.getElementById("pack_15_37_anim").beginElement()
                document.getElementById("pack_15_36_anim").beginElement()
                document.getElementById("pack_15_35_anim").beginElement()
                document.getElementById("pack_15_34_anim").beginElement()
                document.getElementById("pack_15_33_anim").beginElement()
                document.getElementById("pack_15_32_anim").beginElement()
                document.getElementById("pack_15_31_anim").beginElement()
                document.getElementById("pack_15_30_anim").beginElement()
                document.getElementById("pack_15_29_anim").beginElement()
                document.getElementById("pack_15_28_anim").beginElement()
                document.getElementById("pack_15_27_anim").beginElement()
                document.getElementById("pack_15_26_anim").beginElement()
                document.getElementById("pack_15_25_anim").beginElement()
                document.getElementById("pack_15_24_anim").beginElement()
                document.getElementById("pack_15_23_anim").beginElement()
                document.getElementById("pack_15_22_anim").beginElement()
                document.getElementById("pack_15_21_anim").beginElement()
                document.getElementById("pack_15_20_anim").beginElement()
                document.getElementById("pack_15_19_anim").beginElement()
                document.getElementById("pack_15_18_anim").beginElement()
                document.getElementById("pack_15_17_anim").beginElement()
                document.getElementById("pack_15_16_anim").beginElement()
                document.getElementById("pack_15_15_anim").beginElement()
                document.getElementById("pack_15_14_anim").beginElement()
                document.getElementById("pack_15_13_anim").beginElement()
                document.getElementById("pack_15_12_anim").beginElement()
                document.getElementById("pack_15_11_anim").beginElement()
                document.getElementById("pack_15_10_anim").beginElement()
                document.getElementById("pack_15_9_anim").beginElement()
                document.getElementById("pack_15_8_anim").beginElement()
                document.getElementById("pack_15_7_anim").beginElement()
                document.getElementById("pack_15_6_anim").beginElement()
                document.getElementById("pack_15_5_anim").beginElement()
                document.getElementById("pack_15_4_anim").beginElement()
                document.getElementById("pack_15_3_anim").beginElement()
                document.getElementById("pack_15_2_anim").beginElement()
                document.getElementById("pack_15_1_anim").beginElement()
                document.getElementById("pack_15_0_anim").beginElement()
                document.getElementById("pack_14_38_anim").beginElement()
                document.getElementById("pack_13_1_anim").beginElement()
                document.getElementById("pack_13_0_anim").beginElement()
                document.getElementById("bolt_left_109_anim_1").beginElement()
                document.getElementById("bolt_left_109_anim_2").beginElement()
                document.getElementById("bolt_left_109_anim_3").beginElement()
                document.getElementById("piston_full_109_anim").beginElement()
                document.getElementById("latch_anim_1").beginElement()
                document.getElementById("latch_anim_2").beginElement()
                document.getElementById("latch_anim_3").beginElement()
                document.getElementById("pack_7_0_anim").beginElement()
                document.getElementById("pack_5_0_anim").beginElement()
                document.getElementById("top_buttons_1").beginElement()
                document.getElementById("top_buttons_2").beginElement()
                document.getElementById("pack_2_22_anim").beginElement()
                document.getElementById("pack_2_21_anim").beginElement()
                document.getElementById("pack_2_20_anim").beginElement()
                document.getElementById("pack_2_19_anim").beginElement()
                document.getElementById("pack_2_18_anim").beginElement()
                document.getElementById("pack_2_17_anim").beginElement()
                document.getElementById("pack_2_16_anim").beginElement()
                document.getElementById("pack_2_15_anim").beginElement()
                document.getElementById("pack_2_14_anim").beginElement()
                document.getElementById("pack_2_13_anim").beginElement()
                document.getElementById("pack_2_12_anim").beginElement()
                document.getElementById("pack_2_11_anim").beginElement()
                document.getElementById("pack_2_10_anim").beginElement()
                document.getElementById("pack_2_9_anim").beginElement()
                document.getElementById("pack_2_8_anim").beginElement()
                document.getElementById("pack_2_7_anim").beginElement()
                document.getElementById("pack_2_6_anim").beginElement()
                document.getElementById("pack_2_5_anim").beginElement()
                document.getElementById("pack_2_4_anim").beginElement()
                document.getElementById("pack_2_3_anim").beginElement()
                document.getElementById("pack_2_2_anim").beginElement()
                document.getElementById("pack_2_1_anim").beginElement()
                document.getElementById("pack_2_0_anim").beginElement()
                document.getElementById("inside_glow_anim_1").beginElement()
                document.getElementById("lid_open_3_anim").beginElement()
                document.getElementById("lid_open_2_anim").beginElement()
                document.getElementById("lid_open_1_anim").beginElement()
                document.getElementById("glow_ring_1_anim_1").beginElement()
                document.getElementById("glow_ring_1_anim_2").beginElement()
                document.getElementById("glow_ring_1_anim_3").beginElement()
                document.getElementById("glow_ring_1_anim_4").beginElement()
                document.getElementById("glow_ring_2_anim_1").beginElement()
                document.getElementById("glow_ring_2_anim_2").beginElement()
                document.getElementById("glow_ring_2_anim_3").beginElement()
                document.getElementById("glow_ring_2_anim_4").beginElement()
                document.getElementById("flash_anim_1").beginElement()
                document.getElementById("flash_anim_2").beginElement()

            } else if(!this.showDustPack){

                document.getElementById("lid_open3_anim").beginElement()
                document.getElementById("lid_open2_anim").beginElement()
                document.getElementById("lid_open1_anim").beginElement()
                document.getElementById("lid_closed_anim").beginElement()
                document.getElementById("lid_handle_light_off_anim1").beginElement()
                document.getElementById("lid_handle_light_off_anim2").beginElement()
                document.getElementById("lid_handle_light_on_anim").beginElement()
                document.getElementById("lid_shade_anim").beginElement()
                document.getElementById("round_lights_on_anim0").beginElement()
                document.getElementById("round_lights_on_anim1").beginElement()
                document.getElementById("round_lights_on_anim2").beginElement()
                document.getElementById("round_lights_on_anim3").beginElement()
                document.getElementById("lozenge_lights_anim2").beginElement()
                document.getElementById("lozenge_lights_anim1").beginElement()
                document.getElementById("lozenge_lights_anim0").beginElement()

                document.getElementById("glow_leak_display_anim").beginElement()
                document.getElementById("glow_leak_trans1_anim").beginElement()
                document.getElementById("glow_leak_trans2_anim").beginElement()
                document.getElementById("glow_leak_trans3_anim").beginElement()

                document.getElementById("glow_trans1_anim1").beginElement()
                document.getElementById("glow_trans2_anim1").beginElement()
                document.getElementById("glow_trans3_anim1").beginElement()
                document.getElementById("glow_display_anim1").beginElement()

                document.getElementById("glow_trans1_anim2").beginElement()
                document.getElementById("glow_trans2_anim2").beginElement()
                document.getElementById("glow_trans3_anim2").beginElement()
                document.getElementById("glow_display_anim2").beginElement()

                document.getElementById("glow_display_anim3").beginElement()
            } else {
                this.dustPackWrapperClass = 'open';
            }


            setTimeout(function(){
                self.fadePackCompleted = true;
            },2000);
        }

        this.loadComponents();
    },
    loadCollectionsFlovatarIds(data){
        this.flovatarIds = data.flovatarIds;
        if(this.address == ''){
            this.address = data.address;
        }
        if(this.collectionFlovatarFailed && !this.loadingFlovatarFromIdsStarted){
            this.loadFlovatarFromIds();
        }
    },
    loadCollectionsComponentSale(data){
        this.componentSalesTemp = data.componentSales;
        if(this.address == ''){
            this.address = data.address;
        }
        this.loadComponents();
    },
    loadFlovatarFromIds(){
        this.loadingFlovatarFromIdsStarted = true;
        console.log('Load Flovatars one by one in Collection');
        let self = this;
        let timeout = 0;
        _.each(this.flovatarIds, (item) => {
            setTimeout(function(){
                window.getFlovatar(self.address, item);
            }, timeout);
            timeout += 150;
        });
    },
    loadSingleFlovatar(data){
        //console.log('single flovatar loaded');
        //console.log(data);
        this.flovatars.push(data.flovatar);
        this.dataVersion++;
    },
    loadComponents(){
        let self = this;
        self.sparkCount = 0;
        self.rareCount = 0;
        self.epicCount = 0;
        self.legendaryCount = 0;
        self.sparkSaleCount = 0;
        self.rareSaleCount = 0;
        self.epicSaleCount = 0;
        self.legendarySaleCount = 0;
        self.flobitsCount = {};
        self.flobitsSaleCount = {};
        const tpl = {};
        const noteTpl = (it) => {
            const k = it.category == 'spark' ? 'spark' : (it.category == 'boost' ? it.rarity : null);
            if(k && it.templateId && !tpl[k]){ tpl[k] = it.templateId; }
        };

        let collection = [];
        _.each(self.componentSalesTemp, function(item){
            collection.push(item);
            noteTpl(item.metadata);
            if(item.metadata.category == 'spark'){
                self.sparkCount++;
                self.sparkSaleCount++;
            } else if(item.metadata.category == 'boost' && item.metadata.rarity == 'rare'){
                self.rareCount++;
                self.rareSaleCount++;
            } else if(item.metadata.category == 'boost' && item.metadata.rarity == 'epic'){
                self.epicCount++;
                self.epicSaleCount++;
            } else if(item.metadata.category == 'boost' && item.metadata.rarity == 'legendary'){
                self.legendaryCount++;
                self.legendarySaleCount++;
            } else {
                self.flobitsCount[item.metadata.templateId] = self.flobitsCount[item.metadata.templateId] ? self.flobitsCount[item.metadata.templateId] + 1 : 1;
                self.flobitsSaleCount[item.metadata.templateId] = self.flobitsSaleCount[item.metadata.templateId] ? self.flobitsSaleCount[item.metadata.templateId] + 1 : 1;
                if(self.flobitsCount[item.metadata.templateId] && self.flobitsCount[item.metadata.templateId] > 1){
                    if(item.metadata.category == 'land' || item.metadata.category == 'flobotkit' || item.metadata.category == 'fub'){
                        self.groupTerraKit[item.metadata.templateId] = true;
                    } else {
                        self.groupFlobits[item.metadata.templateId] = true;
                    }
                }
            }
        });
        _.each(self.componentsTemp, function(item){
            collection.push(item);
            noteTpl(item);
            if(item.category == 'spark'){
                self.sparkCount++;
            } else if(item.category == 'boost' && item.rarity == 'rare'){
                self.rareCount++;
            } else if(item.category == 'boost' && item.rarity == 'epic'){
                self.epicCount++;
            } else if(item.category == 'boost' && item.rarity == 'legendary'){
                self.legendaryCount++;
            } else {
                self.flobitsCount[item.templateId] = self.flobitsCount[item.templateId] ? self.flobitsCount[item.templateId] + 1 : 1;
                if(self.flobitsCount[item.templateId] && self.flobitsCount[item.templateId] > 1){
                    if(item.category == 'land' || item.category == 'flobotkit' || item.category == 'fub'){
                        self.groupTerraKit[item.templateId] = true;
                    } else {
                        self.groupFlobits[item.templateId] = true;
                    }
                }
            }
        });
        self.boostTpl = tpl;

        let rawTemplates = Alpine.raw(self.templates);
        this.components = collection.sort(function (l,r){
            let lItem = l.metadata ? l.metadata : l;
            let rItem = r.metadata ? r.metadata : r;

            if(lItem.category == rItem.category){
                let lTemp = templateByFlowId(rawTemplates, lItem.templateId);
                let rTemp = templateByFlowId(rawTemplates, rItem.templateId);

                if(lTemp && rTemp) {
                    if (lTemp.name > rTemp.name) {
                        return 1;
                    } else if (lTemp.name < rTemp.name) {
                        return -1;
                    } else {
                        if(lItem.mint > rItem.mint){
                            return 1
                        } else if(lItem.mint < rItem.mint){
                            return -1
                        } else {
                            return 0;
                        }
                    }
                } else {
                    if(lItem.templateId > rItem.templateId){
                        return 1;
                    } else if(lItem.templateId < rItem.templateId){
                        return -1;
                    } else {
                        return 0;
                    }
                }
            } else {
                if(lItem.category > rItem.category){
                    return 1;
                } else {
                    return -1;
                }
            }
        });
        this.dataVersion++;
    },

    componentsFlobit(){
        return memoized('componentsFlobit', this.dataVersion + '|' + this.components.length, () => _.filter(Alpine.raw(this.components), function(component){
            let metadata = (component.metadata && component.metadata.category) ? component.metadata : component;
            return metadata.category != 'spark' && metadata.category != 'boost' && metadata.category != 'land' && metadata.category != 'fub' && metadata.category != 'flobotkit';
        }));
    },
    componentsTerraKit(){
        return memoized('componentsTerraKit', this.dataVersion + '|' + this.components.length, () => _.filter(Alpine.raw(this.components), function(component){
            let metadata = (component.metadata && component.metadata.category) ? component.metadata : component;
            return metadata.category == 'land' || metadata.category == 'fub' || metadata.category == 'flobotkit';
        }));
    },
    componentsStackedFlobit(){
        let collection = [];
        let self = this;
        _.each(this.groupFlobits, function(val, key){
            let temp = self.getTemplateById(key);
            collection.push({
                templateId: key,
                count: self.flobitsCount[key],
                salesCount: self.flobitsSaleCount[key] ? self.flobitsSaleCount[key] : 0,
                category: temp ? temp.category : 'N/A',
                name: temp ? temp.name : 'N/A',
                rarity: temp ? temp.rarity : 'N/A'
            });
        });
        return collection;
    },
    componentsStackedTerraKit(){
        let collection = [];
        let self = this;
        _.each(this.groupTerraKit, function(val, key){
            let temp = self.getTemplateById(key);
            collection.push({
                templateId: key,
                count: self.flobitsCount[key],
                salesCount: self.flobitsSaleCount[key] ? self.flobitsSaleCount[key] : 0,
                category: temp ? temp.category : 'N/A',
                name: temp ? temp.name : 'N/A',
                rarity: temp ? temp.rarity : 'N/A'
            });
        });
        return collection;
    },
    showOpenPack(){
        return this.isCollectionOwner();
    },
    isCollectionOwner(){
        return (this.user && this.address == this.user.addr);
    },
    selectPackToOpen(pack){
        if(this.showOpenPack()){
            const type = this.packType(pack);
            this.selectedPackType = type;
            this.componentsPackTemp = this.components;
            if(type == 'flobits' || type == 'terrakit' || type == 'dustpack' || type == 'standard' || type == 'deluxe'){
                this.showTerraKit = type == 'terrakit';
                this.showDustPack = type == 'dustpack';
                this.showGenesis = (type == 'standard' || type == 'deluxe') ? type : null;
                this.genesisOpening = false;
                console.log(pack);
                console.log(this.showTerraKit);
                console.log(this.showDustPack);
                this.showPackModal = true;
                this.selectedPackToOpen = pack;
            } else {
                window.openPack(pack);
            }
        }
    },
    startPackOpening(){
        this.showPackAnimation = true;
        if(this.showGenesis){ return; }  // the loop video keeps playing until the tx is sealed

        if(this.showTerraKit){
            document.getElementById("pulse1").beginElement()
            document.getElementById("pulse2").beginElement()
            document.getElementById("pulse3").beginElement()
            document.getElementById("pulse4").beginElement()
            document.getElementById("pulse5").beginElement()
            document.getElementById("pulse6").beginElement()
            document.getElementById("pulse7").beginElement()
            document.getElementById("pulse8").beginElement()
            document.getElementById("pulse9").beginElement()
            document.getElementById("pulse10").beginElement()
        } else if(!this.showDustPack){
            document.getElementById("message_move").beginElement()
            document.getElementById("message_scale").beginElement()

            document.getElementById("pulse0").beginElement()
            document.getElementById("pulse1").beginElement()
            document.getElementById("pulse2").beginElement()
            document.getElementById("pulse3").beginElement()
            document.getElementById("pulse4").beginElement()
            document.getElementById("pulse5").beginElement()
            document.getElementById("pulse6").beginElement()
            document.getElementById("pulse7").beginElement()
            document.getElementById("pulse8").beginElement()
            document.getElementById("pulse9").beginElement()
            document.getElementById("pulse10").beginElement()
            document.getElementById("pulse11").beginElement()
            document.getElementById("pulse12").beginElement()
            document.getElementById("pulse13").beginElement()
            document.getElementById("pulse14").beginElement()
            document.getElementById("pulsing_lights_anim").beginElement()
        } else {
            this.dustPackWrapperClass = 'loading';
        }
    },
    claimAirdropFlobits(){
        this.flowFailure = null;
        this.componentsPackTemp = this.components;
        this.hidePackOpenBtn = true;
        if(this.isDapperWallet()){
            // Dapper signs only approved transactions: the original claim-flobits (20 Flovatars per press), pressed as often as needed
            const rounds = Math.max(1, legacyRounds(this.claimables));
            window.claimFlobitsInBatches(Array.from({length: rounds}, () => ({flobits: 0})), {kind: 'legacy', address: this.address});
            return;
        }
        let chunks = this.ownClaimPlan();
        if(chunks.length == 0){
            chunks = [{ids: [], owners: [], claimWallet: true, flobits: 0, limit: 1000}];
        }
        const check = flowCheck(chunks, this.flowStateForPlan());
        window.claimFlobitsInBatches(chunks, {kind: 'own', address: this.address, batchesAffordable: check.known ? check.batchesAffordable : null});
    },
    ownClaimPlan(){
        const e = claimEntries(this.claimables);
        return planClaimChunks({walletCount: e.walletCount, entries: e.own}, window.claimLimits || {}, this.flowStateForPlan());
    },
    childClaimPlan(){
        // the parent pays the fees; the Flobits (and their storage) go to the child accounts
        return planClaimChunks({walletCount: 0, entries: claimEntries(this.claimables).child}, window.claimLimits || {}, this.flowStateForPlan());
    },
    claimFlowCheck(kind){
        if(this.isDapperWallet() || !this.flowWallet){
            return {known: false, ok: true, add: 0, minAdd: 0};
        }
        return flowCheck(kind == 'child' ? this.childClaimPlan() : this.ownClaimPlan(), this.flowStateForPlan());
    },
    fmtFlow(v){
        const n = parseFloat(v);
        return Number.isFinite(n) ? n.toFixed(3) : '0.000';
    },
    /**
     * FLOW hint for the claim (kind 'own' | 'child'): after a storage-check failure the exact amount to add; before the
     * claim a hint when the wallet's FLOW can't pay the network fees (never blocks: some wallets pay the fee for the user).
     */
    flowNoticeText(kind){
        const f = this.flowFailure;
        if(f && f.kind == kind){
            if(f.add > 0){
                return 'Flow needs a little more FLOW in ' + (f.isPayer ? 'your wallet' : 'the wallet ' + f.account)
                    + ' to pay the network fee and keep its storage: add at least ' + this.fmtFlow(f.add) + ' FLOW'
                    + (f.balance !== undefined ? ' (it has ' + this.fmtFlow(f.balance) + ')' : '') + ', then press Claim again.';
            }
            if(f.known){
                return 'That claim transaction was too big for your wallet\'s FLOW (' + this.fmtFlow(f.balance) + '). Press Claim again: the next claims are split into smaller transactions it can pay for.';
            }
            return 'Flow needs a little more FLOW in your wallet to pay the network fee and keep its storage. Add some FLOW, then press Claim again.';
        }
        if(this.claimRun.active){
            return '';
        }
        const c = this.claimFlowCheck(kind);
        if(!c.known || c.ok){
            return '';
        }
        if(c.minAdd > 0){
            return 'Your wallet has ' + this.fmtFlow(c.balance) + ' FLOW. Flow needs at least ' + this.fmtFlow(c.minNeeded)
                + ' FLOW in it to claim (network fee reserve + storage): add at least ' + this.fmtFlow(c.minAdd)
                + ' FLOW. If your wallet pays network fees for you, you can claim anyway.';
        }
        return 'Your wallet\'s FLOW (' + this.fmtFlow(c.balance) + ') pays for ' + c.batchesAffordable + ' of the claim transactions. Add '
            + this.fmtFlow(c.add) + ' FLOW to claim everything now, or claim what it covers and the rest later.';
    },
    copyClaimAddress(){
        const a = (this.flowFailure && this.flowFailure.account) || this.address;
        if(navigator.clipboard && a){
            navigator.clipboard.writeText(a);
            this.flowAddressCopied = true;
            setTimeout(() => { this.flowAddressCopied = false; }, 2000);
        }
    },
    airdropClaimTxCount(){
        if(this.isDapperWallet()){
            return legacyRounds(this.claimables);
        }
        return this.ownClaimPlan().length;
    },
    childFlobits(){
        return totalFlobits(claimEntries(this.claimables).child);
    },
    childFlobitFlovatars(){
        return claimEntries(this.claimables).child.length;
    },
    childrenWithoutFlobitCollection(){
        return this.claimables && this.claimables.childAddressesWithoutComponentCollection ? this.claimables.childAddressesWithoutComponentCollection : [];
    },
    claimChildFlobits(){
        this.flowFailure = null;
        const chunks = this.childClaimPlan();
        if(chunks.length > 0){
            const check = flowCheck(chunks, this.flowStateForPlan());
            window.claimFlobitsInBatches(chunks, {kind: 'child', address: this.address, batchesAffordable: check.known ? check.batchesAffordable : null});
        }
    },
    listedFlobits(){
        return listedSummary(this.claimables);
    },
    listedFlobitsText(){
        const l = this.listedFlobits();
        return l.flobits + (l.flobits == 1 ? ' airdrop waits' : ' airdrops wait') + ' in the Inbox of ' + l.flovatars
            + (l.flovatars == 1 ? ' Flovatar' : ' Flovatars') + ' you listed for sale. Cancel the listing to claim '
            + (l.flobits == 1 ? 'it' : 'them') + ' (if the Flovatar sells, the buyer gets ' + (l.flobits == 1 ? 'it' : 'them') + ').';
    },
    claimProgress(detail){
        this.claimRun = {kind: detail.kind, active: !!detail.active, done: detail.done, total: detail.total, flobits: detail.flobits,
            failed: false, finished: !detail.active && detail.done == detail.total};
    },
    claimFailed(detail){
        this.claimRun = {kind: detail.kind, active: false, done: detail.done, total: detail.total, flobits: detail.flobits, failed: true, finished: false,
            message: ('' + (detail.message || '')).slice(0, 300)};
        if(detail.storage){
            this.handleFlowFailure(detail.kind == 'child' ? 'child' : 'own', detail.storage);
        }
        if(detail.kind != 'child' && detail.done == 0){
            // nothing was claimed: back to the "Open Airdrop Pack" button
            this.showPackAnimation = false;
            this.hidePackOpenBtn = false;
        }
    },
    handleFlowFailure(kind, storage){
        const payer = ('' + (this.user && this.user.addr ? this.user.addr : this.address)).toLowerCase();
        const account = (storage.account || '').toLowerCase();
        const isPayer = !account || account == payer;
        // a receiving (child) account only needs storage capacity: exactly what the error says is missing
        this.flowFailure = {kind, account: account || payer, isPayer, add: isPayer ? 0 : flowToAdd(storage, 0)};
        if(isPayer){
            // the payer: re-read its FLOW (the failed transaction charged its fee too) and size the smallest next claim
            this.refreshFlowWallet().then(() => {
                const c = this.claimFlowCheck(kind);
                // known balance: the cheapest next claim (one Flovatar, limit 1,000); 0 = the re-planned (smaller) batches fit
                const add = c.known ? c.minAdd : flowToAdd(storage, 0);
                this.flowFailure = {kind, account: account || payer, isPayer, add, known: c.known, balance: c.known ? c.balance : undefined};
            });
        }
    },
    claimProgressText(){
        const r = this.claimRun;
        if(r.failed){
            return r.done > 0
                ? 'Claimed ' + r.done + ' of ' + r.total + ' batches (' + r.flobits + ' Flobits). The rest is still in the Inbox: press Claim again to continue.'
                    + (r.message ? ' (' + r.message + ')' : '')
                : 'Nothing was claimed. Your airdrops are still in the Inbox: try again.';
        }
        if(r.active){
            return 'Claiming ' + (r.done + 1) + '/' + r.total + '… approve each transaction in your wallet.';
        }
        return r.total > 1 ? 'Claimed in ' + r.total + ' transactions.' : '';
    },
    startAirdropPackOpening(){
        this.showPackAnimation = true;
    },
    handlePackOpening(){
        this.showPackOpening = true;
    },
    handleInboxClaimed(){
        console.log('inbox claimed successfully!');
        this.showPackOpening = true;
        this.refreshClaimables();
    },
    hidePackOpening(){
        let self = this;
        self.fadePackOpening = true;
        setTimeout(function(){
            self.showPackAnimation = false;
            self.showPackOpening = false;
            self.fadePackOpening = false;
            self.selectedPackType = null;
            self.selectedPackToOpen = null;
        },1000);
    },
    getRarityText(flovatar){
        if(flovatar.metadata){
            return window.getFlovatarRarityText(flovatar);
        } else {
            return '';
        }
    },

    getRarityColor(flovatar){
        return this.getRarityClassByName(this.getRarityText(flovatar));
    },
    getRarityColorComponent(component){
        return component.metadata ? component.metadata.rarity : component.rarity;
    },
    getMaxMintable(templateId){
        let template = templateByFlowId(this.templates, templateId);
        return template ? template.max_mintable : '';
    },
    getComponentMint(component){
        let compMint = component.metadata ? component.metadata.mint : component.mint;
        let maxMint = this.getMaxMintable(component.metadata ? component.metadata.templateId : component.templateId);
        return '# ' + compMint + ' / '+maxMint;
    },
    isComponentFlobit(component){
        let meta = this.getComponentMeta(component);
        return !(meta.category == 'spark' || meta.category == 'boost' || meta.category == 'land' || meta.category == 'fub' || meta.category == 'flobotkit');
    },
    isComponentUpgradableFlobit(component){
        let meta = this.getComponentMeta(component);
        return this.burnList && this.burnList.length < 10 && (!this.burnRarity || this.burnRarity == meta.rarity) && !this.isFlobitInUpgradeList(component) && this.isComponentFlobit(component);
    },
    isFlobitInUpgradeList(component){
        let match = _.find(this.burnList, item => {
            return item.id == component.id;
        });
        return match ? true : false;
    },
    addFlobitToUpgrade(component){
        let meta = this.getComponentMeta(component);
        if(!this.isFlobitInUpgradeList(component) && this.burnList.length < 10){
            this.burnList.push(component);
            if(!this.burnRarity){
                this.burnRarity = meta.rarity;
            }
        }
    },
    removeFlobitToUpgrade(component){
        let meta = this.getComponentMeta(component);
        this.burnList = _.filter(this.burnList, item => {
            return item.id != component.id;
        });
        if(this.burnList.length == 0){
            this.burnRarity = null;
        }
    },
    getComponentMeta(component){
        return component.metadata ? component.metadata : component;
    },
    getComponentCategory(component){
        let meta = this.getComponentMeta(component);
        if(this.isComponentFlobit(component)){
            return 'Category'
        }
        return component.metadata ? component.metadata.category : component.category;
    },
    getComponentName(component){
        let meta = this.getComponentMeta(component);
        if(meta.category == 'boost'){
            return 'Booster'
        }
        return component.metadata ? component.metadata.name : component.name;
    },
    getComponentOutlineClass(component){
        return (this.getComponentName(component) == 'Booster' || this.getComponentName(component) == 'Spark'  || this.getComponentName(component) == 'FUB' || this.getComponentName(component) == 'Asteroid' || this.getComponentName(component) == 'Flobot Kit') ? '' : 'builder-component-thumb'
    },
    getTemplateById(id){
        return templateByFlowId(this.templates, id);
    }

}));


window.initCollection = function(dispatch, address, addressName, dustEnabled){
    window.dispatch = dispatch;
    if(address) {
        //window.getCollections(address);
        window.getCollectionsFlovatarIds(address);
        window.getCollectionsPack(address);
        window.getCollectionsFlovatar(address);
        window.getCollectionsFlovatarSale(address);
        window.getCollectionsComponent(address);
        window.getCollectionsComponentSale(address);
        window.getCollectionsFlobot(address);
        window.getCollectionsCollectible(address);
        if(dustEnabled) {
            window.getClaimables(address);
        }
    } else if(addressName){
        //window.getCollectionsByName(addressName);
        window.getCollectionsByNameFlovatarIds(addressName);
        window.getCollectionsByNamePack(addressName);
        window.getCollectionsByNameFlovatar(addressName);
        window.getCollectionsByNameFlobot(addressName);
        window.getCollectionsByNameFlovatarSale(addressName);
        window.getCollectionsByNameComponent(addressName);
        window.getCollectionsByNameComponentSale(addressName);
        window.getCollectionsByNameCollectible(addressName);
        if(dustEnabled) {
            window.getClaimablesByName(addressName);
        }
    }
}
