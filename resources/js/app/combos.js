import Alpine from 'alpinejs';
import {compose, previewKeys} from './combos-logic.mjs';
import {croppedThumb} from './flobit-thumb.mjs';

/**
 * Flobit combos page (/flobits/combos, resources/views/flobit-combos.blade.php). Each card has a "without" and a "with"
 * stage; a stage is drawn when it first scrolls into view (so its one-shot animations play while you look at it) and
 * again on Replay. The SVGs come once from window.flobitCombos (App\Support\FlobitCombos::payload) and are composed in
 * the site order with the site's own wrapper (window.wrapSvg).
 */
Alpine.data('flobitCombos', (data) => ({
    data: data || {pieces: {}, combos: []},
    thumbs: {},

    init(){
        const stages = Array.from(this.$el.querySelectorAll('[data-combo-stage]'));
        if(!('IntersectionObserver' in window)){
            stages.forEach((el) => this.draw(el));
        } else {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((e) => {
                    if(e.isIntersecting){
                        io.unobserve(e.target);
                        this.draw(e.target);
                    }
                });
            }, {rootMargin: '0px 0px -15% 0px'});
            stages.forEach((el) => io.observe(el));
        }
        this.$el.querySelectorAll('[data-combo-thumb]').forEach((img) => this.crop(img));
    },

    combo(key){
        return (this.data.combos || []).find((c) => c.key === key) || null;
    },

    draw(el){
        const [key, which] = String(el.getAttribute('data-combo-stage')).split(':');
        const wrap = typeof window.wrapSvg === 'function' ? window.wrapSvg : null;
        el.innerHTML = compose(this.data, previewKeys(this.combo(key), which), wrap);
        el.setAttribute('data-drawn', String((parseInt(el.getAttribute('data-drawn') || '0', 10) || 0) + 1));
    },

    replay(key){
        // a fresh copy of the markup restarts every CSS/SMIL animation of the preview
        // $root, not $el: called from the card's Replay button, where $el is the button
        this.$root.querySelectorAll('[data-combo-stage^="' + key + ':"]').forEach((el) => this.draw(el));
    },

    // piece thumbnails: layer art cropped to its drawn bounds (same helper as /upgrader); backgrounds keep the image
    crop(img){
        const id = img.getAttribute('data-combo-thumb');
        croppedThumb(id).then((url) => { if(url){ img.src = url; } });
    },
}));
