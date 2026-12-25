import Alpine from "alpinejs";

Alpine.data('componentData', (address, templates, componentSaleOffer) => ({
    templates: templates,
    address: address,
    componentSaleOffer: componentSaleOffer,
    isLoading: true,
    fromIndex: false, // shown from our index (e.g. on Flow EVM): read-only
    component: null,
    sale: null,
    currentPrice : null,
    currentPriceChange : null,
    changePriceOpen: false,
    showSale: false,
    showGift: false,
    currentGiftAddress: '',
    showZoomModal: false,
    init(){
        if(this.componentSaleOffer) {
            this.currentPrice = parseFloat(this.componentSaleOffer.price);
            this.currentPriceChange = this.currentPrice;
        }
    },
    isDapperSale(){
        return (this.componentSaleOffer);
    },
    showSaleBtn(){
        let sameWallet = (this.isDapperSale() && this.isDapperWallet()) || (!this.isDapperSale() && !this.isDapperWallet())
        return this.isSale() && !this.isOwned() && !this.showSale && sameWallet;
    },
    getDapperListing(){
        return (this.flovatarSaleOffer && this.flovatarSaleOffer.is_dapper);
    },
    sendGift(){
        console.log('send component gift clicked!');
        if(this.component && this.isOwned() && this.currentGiftAddress) {
            console.log('send component gift');
            window.componentSendGift(this.component.id, this.currentGiftAddress);
        }
    },
    isSale() {
        // A Flowty/Flovatar-marketplace listing holds the NFT in the seller's sale collection, so the owner read is
        // empty and the page falls back to the indexed copy (fromIndex): that copy must not hide the sale.
        return (this.isDapperSale() && this.component) || (this.sale && (!this.component || this.fromIndex));
    },
    isComponent() {
        return !this.isSale();
    },
    isOwned(){
        if(this.fromIndex && !this.sale){
            return false;
        }
        if(this.user && this.address){
            return this.user.addr == this.address;
        }
        return null;
    },
    isFlobit(){
        return (this.category() != 'spark' && this.category() != 'boost' && this.category() != 'land' && this.category() != 'fub' && this.category() != 'flobotkit');
    },
    getMarketplaceUrl(){
        if(this.category() == 'boost' || this.category() == 'land' || this.category() == 'flobotkit' || this.category() == 'fub'){
            return '/marketplace#templatecat=' + this.category() + '&rarity=' + this.rarity();
        }  else {
            return '/marketplace#templatecat=flobits&templateid=' + this.templateId()
        }
    },
    meta(){
        if(this.component){
            return this.component;
        } else if(this.sale){
            return this.sale.metadata;
        }
        return null;
    },
    template(){
        if(!this.meta()){
            return null;
        }
        return  _.find(this.templates, { 'flow_id': parseInt(this.meta().templateId, 10)});
    },
    svg(){
        if(!this.meta()){
            return '';
        }
        let template = _.find(this.templates, { 'flow_id': parseInt(this.meta().templateId, 10)});
        return template ? wrapSvg(template.svg) : '';
    },
    name(){
        if(!this.meta()){
            return '';
        }
        return this.category() == 'boost' ? this.meta().name + ' Booster' : this.meta().name;
    },
    description(){
        return this.meta() ? this.meta().description : '';
    },
    flobitId(){
        return this.meta() ? this.meta().id : '';
    },
    templateId(){
        return this.meta() ? this.meta().templateId : '';
    },
    mint(){
        let template = this.template();
        return (this.meta() && template) ? this.meta().mint + ' / ' + template.max_mintable : '';
    },
    category(){
        return this.meta() ? this.meta().category : '';
    },
    color(){
        return this.meta() ? this.meta().color : '';
    },
    series(){
        return this.template() ? this.template().series : '';
    },
    burned(){
        return this.template() ? this.template().burned : '';
    },
    maxMintable(){
        return this.template() ? this.template().max_mintable : '';
    },
    rarity(){
        return this.template() ? this.template().rarity : '';
    },
    loggedIn(){
        return (this.user && this.profile && this.profile.balance);
    },
    createSale(){
        if(this.component && this.isOwned() && this.currentPrice) {
            console.log('create component sale');
            window.createComponentSale(this.component.id, this.currentPrice);
        }
    },
    changePrice(){
        if(this.sale && this.isOwned() && this.currentPriceChange) {
            console.log('change price');
            window.updateComponentSale(this.sale.id, this.currentPriceChange);
        }
    },
    cancelSale(){
        if(this.isSale() && this.isOwned()) {
            console.log('cancel sale');
            window.cancelComponentSale(this.isDapperSale() ? this.component.id : this.sale.id, this.isDapperSale() ? this.componentSaleOffer.listing_id : this.sale.id);
        }
    },
    // marketplace cart (resources/js/app/market-cart.js): this FLOW listing as a marketplace row (Dapper listings: none)
    cartSale(){
        if(this.isDapperSale() || !this.sale || !this.isSale() || !this.address){
            return null;
        }
        return {item_type: 'App\\Models\\FlovatarComponent', flow_id: this.sale.id, flow_address: this.address, price: this.sale.price, is_dapper: false};
    },
    cartExtra(){
        const t = this.template();
        return {name: this.name(), rarity: this.rarity(), category: this.category(), templateId: t ? String(t.flow_id) : '',
            thumb: t ? '/api/image/template/' + t.flow_id : ''};
    },
    buySale(){
        if(this.isSale() && !this.isOwned()) {
            console.log('buy sale');
            let saleId = this.isDapperSale() ? this.componentSaleOffer.listing_id : this.sale.id;
            let price = this.isDapperSale() ? this.componentSaleOffer.price : this.sale.price;
            let tokenId = this.isDapperSale() ? this.componentSaleOffer.flow_id : this.sale.id;
            window.buyComponentSale(this.address, tokenId, price, saleId);
        }
    }
}));

window.initComponent = function(dispatch, address, componentId){
    window.dispatch = dispatch;
    window.getComponent(address, componentId);
    window.getComponentSale(address, componentId);
}
