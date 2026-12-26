import Alpine from "alpinejs";
import {geoEditor} from "../geo";
import {backgroundOptions, backgroundIds, normalizeBackground, stageState, slotAction, slotAvailable} from "./collectible-background-logic.mjs";

Alpine.data('collectibleData', (address, collectibleId, templates, collectibleSaleOffer) => ({
    templates: templates,
    address: address,
    collectibleSaleOffer: collectibleSaleOffer,
    isLoading: true,
    fromIndex: false, // shown from our index (e.g. on Flow EVM): read-only
    ...geoEditor('collectibleLat', 'collectibleLon'), // GEO Location editor (OpenStreetMap), resources/js/geo.js
    // Psyche background (config psyche_background.enabled -> window.PSYCHE_BG): Flovatar background Flobit slot
    bgEnabled: !!(window.PSYCHE_BG && window.PSYCHE_BG.enabled),
    components: null,
    bgState: null,
    bgSelected: '',
    nobgSvg: null,
    collectible: null,
    collectibleId: collectibleId,
    sale: null,
    currentPrice : null,
    currentPriceChange : null,
    changePriceOpen: false,
    showSale: false,
    showGift: false,
    currentGiftAddress: '',
    currentCreatorName: null,
    currentOwnerName: null,
    collectibleName: '',
    collectibleLat: 0,
    collectibleLon: 0,
    searchAddress: '',
    foundAddress: '',
    collectibleStory: '',
    init(){
        if(this.collectibleSaleOffer) {
            this.currentPrice = parseFloat(this.collectibleSaleOffer.price);
            this.currentPriceChange = this.currentPrice;
        }
    },
    loadCollectible(collectible, fromIndex){
        this.fromIndex = !!fromIndex;
        console.log('load collectible');
        this.collectible = collectible;
        this.isLoading = false;
        if(this.collectible && this.bgState === null){
            this.refreshBackground();
        }
        if(this.collectible && this.creatorAddress()){
            window.getAddressProfile(this.creatorAddress());
            window.getAddressOwnerProfile(this.address);
            this.searchAddress = this.position();
            if(this.position()){
                this.geocodeAddress();
            }
        }
    },
    creatorAddress(){
        if(this.currentCreatorName){
            return this.currentCreatorName+'.find';
        }
        return this.collectible ? this.collectible.creatorAddress : '';
    },
    ownerAddress(){
        if(this.currentOwnerName){
            return this.currentOwnerName;
        }
        return this.address;
    },
    creatorAddressName(){
        if(this.currentCreatorName){
            return this.currentCreatorName+'.find';
        }
        return this.collectible ? this.collectible.creatorAddress : '';
    },
    ownerAddressName(){
        if(this.currentOwnerName){
            return this.currentOwnerName+'.find';
        }
        return this.address;
    },
    isDapperSale(){
        return (this.collectibleSaleOffer);
    },
    showSaleBtn(){
        let sameWallet = (this.isDapperListing() && this.isDapperWallet()) || (!this.isDapperListing() && !this.isDapperWallet());
        return this.isSale() && !this.isOwned() && !this.showSale && sameWallet;
    },
    isDapperListing(){
        return (this.collectibleSaleOffer && this.collectibleSaleOffer.is_dapper);
    },
    sendGift(){
        console.log('send collectible gift clicked!');
        if(this.collectible && this.isOwned() && this.currentGiftAddress) {
            console.log('send collectible gift');
            window.collectibleSendGift(this.collectible.id, this.currentGiftAddress);
        }
    },
    isSale() {
        return this.isDapperSale() != null;
    },
    isCollectible() {
        return !this.isSale();
    },
    isOwned(){
        if(this.fromIndex){
            return false;
        }
        if(this.user && this.address){
            return this.user.addr == this.address;
        }
        return null;
    },
    meta(){
        if(this.collectible){
            return this.collectible;
        } else if(this.sale){
            return this.sale.metadata;
        }
        return null;
    },
    svg(){
        return this.collectible ? this.collectible.svg : '';
    },
    name(){
        return this.collectible ? this.collectible.name : '';
    },
    description(){
        return this.collectible ? this.collectible.description : '';
    },
    mint(){
        return this.collectible ? this.collectible.mint : '';
    },
    series(){
        return this.collectible ? this.collectible.series : '';
    },
    rarity(){
        return this.getRarityClass();
    },
    story(){
        return this.collectible && this.collectible.bio.story ? this.collectible.bio.story : '';
    },
    position(){
        return this.collectible && this.collectible.bio.position ? this.collectible.bio.position : '';
    },
    setName(){
        console.log('set name');
        if(this.isOwned() && this.isCollectible() && this.loggedIn()){
            //console.log('set name execute');
            window.collectibleSetName(this.collectible.id, this.collectibleName);
        }
    },
    setPosition(){
        console.log('set position');
        if(this.isOwned() && this.isCollectible() && this.loggedIn()){
            //console.log('set name execute');
            window.collectibleSetPosition(this.collectible.id, this.collectibleLat, this.collectibleLon);
        }
    },
    addStory(){
        console.log('add story');
        if(this.isOwned() && this.isCollectible() && this.loggedIn()){
            //console.log('set name execute');
            window.collectibleAddStory(this.collectible.id, this.collectibleStory);
        }
    },
    rarityText(){
        return this.collectible ? window.getCollectibleRarityScore(this.collectible, this.templates) : 0;
    },
    getRarityCountText(type){
        let count = 0;
        if(this.collectible && this.collectible.layers){
            _.each(this.collectible.layers, item => {
                let template = _.find(self.templates, temp => { return temp.flow_id == item; });
                if(template){
                    if(template.rarity == type){
                        count++;
                    }
                }
            });
        }
        return count;
    },
    getRarityClass(){
        if(this.collectible){
            return window.getCollectibleRarityText(this.collectible, this.templates);
        }
        return 'common';
    },

    combination(){
        return this.collectible ? this.collectible.combination : '';
    },
    combinationUrl(){
        return '/builder/dust#combination='+this.combination();
    },
    loggedIn(){
        return (this.user && this.profile && this.profile.balance);
    },
    createSale(){
        if(this.collectible && this.isOwned() && this.currentPrice) {
            console.log('create component sale');
            window.createCollectibleSale(this.collectible.id, this.currentPrice);
        }
    },
    cancelSale(){
        if(this.isSale() && this.isOwned()) {
            console.log('cancel sale');
            window.cancelCollectibleSale(this.isDapperSale() ? this.collectible.id : this.sale.id, this.isDapperSale() ? this.collectibleSaleOffer.listing_id : this.sale.id);
        }
    },
    buySale(){
        if(this.isSale() && !this.isOwned()) {
            console.log('buy sale');
            let saleId = this.isDapperSale() ? this.collectibleSaleOffer.listing_id : this.sale.id;
            let price = this.isDapperSale() ? this.collectibleSaleOffer.price : this.sale.price;
            let tokenId = this.isDapperSale() ? this.collectibleSaleOffer.flow_id : this.sale.id;
            window.buyCollectibleSale(this.address, tokenId, price, saleId);
        }
    },
    loadCreatorName(profile){
        if(profile && profile.name){
            this.currentCreatorName = profile.name;
        }
    },
    loadOwnerName(profile){
        if(profile && profile.name){
            this.currentOwnerName = profile.name;
        }
    },
    // ---- Psyche background -----------------------------------------------------------------------------------
    loadComponents(components){
        this.components = components || [];
        this.refreshBackground();
    },
    refreshBackground(){
        if(!this.bgEnabled || !window.getCollectibleBackground){
            return;
        }
        window.getCollectibleBackground(this.address, this.collectibleId, backgroundIds(this.components));
    },
    loadBackground(detail){
        if(!detail || parseInt(detail.collectibleId, 10) !== parseInt(this.collectibleId, 10)){
            return;
        }
        this.bgState = detail.error ? {error: true} : Object.assign({}, detail.data || {}, {background: normalizeBackground(detail.data ? detail.data.background : null)});
        this.nobgSvg = null;
    },
    backgroundChanged(){
        this.bgSelected = '';
        this.nobgSvg = null;
        this.refreshBackground();
    },
    equippedBackground(){
        return this.bgState && this.bgState.background ? this.bgState.background : null;
    },
    bgSlotVisible(){
        return slotAvailable({enabled: this.bgEnabled, owned: this.isOwned(), fromIndex: this.fromIndex, isSale: this.isSale(), state: this.bgState});
    },
    bgOptions(){
        return backgroundOptions(this.components, this.bgState ? this.bgState.restricted : []);
    },
    bgAction(){
        return slotAction({selectedId: this.bgSelected, equipped: this.equippedBackground()});
    },
    bgStage(){
        return stageState({selectedId: this.bgSelected, components: this.components, equipped: this.equippedBackground()});
    },
    previewTemplateId(){
        const st = this.bgStage();
        return st.mode === 'preview' ? st.templateId : null;
    },
    displaySvg(){
        const st = this.bgStage();
        if(st.mode !== 'preview'){
            return this.svg();
        }
        if(!st.needsNobg){
            return this.svg();
        }
        if(this.nobgSvg === null){
            this.nobgSvg = '';
            fetch('/api/image/collectible/'+this.collectibleId+'/nobg').then(r => r.ok ? r.text() : '').then(t => { this.nobgSvg = t || this.svg(); }).catch(() => { this.nobgSvg = this.svg(); });
        }
        return this.nobgSvg;
    },
    setBackground(){
        if(this.bgAction() === 'set' && this.bgSlotVisible() && this.loggedIn()){
            window.collectibleSetBackground(this.collectible.id, this.bgSelected);
        }
    },
    removeBackground(){
        if(this.bgAction() === 'remove' && this.bgSlotVisible() && this.loggedIn()){
            window.collectibleRemoveBackground(this.collectible.id);
        }
    },
    saveSvg() {
        let svg = window.wrapSvg(this.svg());
        svg = svg.replace('width="100%"', 'width="3000"').replace('height="100%"', 'height="3000"');
        const base64 = window.btoa(unescape(encodeURIComponent(svg)));
        const src = "data:image/svg+xml;base64," + base64;

        const evt = new MouseEvent("click", {
            view: window,
            bubbles: false,
            cancelable: true
        });
        const a = document.createElement("a");
        a.setAttribute("download", `psyche-likee-${this.mint()}-${ (new Date().getTime()).toString(10) }.svg`);
        a.setAttribute("href", src);
        a.setAttribute("target", '_blank');
        a.dispatchEvent(evt);
        a.remove();
    }
}));

window.initCollectible = async function(dispatch, address, collectibleId){
    window.dispatch = dispatch;
    address = await window.resolveItemOwner('collectible', collectibleId, address); // headless: owner confirmed on chain
    window.getDustCollectible(address, collectibleId);
}
