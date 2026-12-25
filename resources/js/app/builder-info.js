import Alpine from 'alpinejs';
import {shouldAutoOpen, markSeen, likeeFacts, fmt, rarityLine} from './builder-info-logic.mjs';

/**
 * "How this builder works" dialog on the Flow builders (resources/views/partials/builder-info.blade.php): opens by itself
 * on the first visit of each builder, then from the "?" button in the machine's button row (window event
 * builder-info-open). The Likee box reads its live numbers from the builder's own window.templates / window.series.
 */

// never kept on the component: Alpine would wrap Storage in a proxy and its methods then throw "Illegal invocation"
function store() {
    try {
        return window.localStorage;
    } catch (e) {
        return null;
    }
}

Alpine.data('builderInfo', (kind) => ({
    kind,
    open: false,
    likee: null,
    init() {
        if (kind === 'likee') {
            this.likee = likeeFacts(window.templates || [], window.series || []);
        }
        if (shouldAutoOpen(store(), kind)) {
            this.show();
        }
    },
    show() {
        this.open = true;
        // focus the dialog itself (Tab then reaches the close / Got it buttons) without painting a focus ring on load
        this.$nextTick(() => {
            if (this.$refs.box) {
                this.$refs.box.focus({preventScroll: true});
            }
        });
    },
    close() {
        this.open = false;
        markSeen(store(), kind);
    },
    backdrop(e) {
        const t = e.target;
        if (t === e.currentTarget || (t.classList && (t.classList.contains('modal-content') || t.classList.contains('modal-inner')))) {
            this.close();
        }
    },
    fmt,
    rarityLine,
}));
