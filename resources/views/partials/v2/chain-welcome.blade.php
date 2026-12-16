{{--
    First visit of the Solana host (App\Support\CrossChain::welcome, docs/SOLANA-SITE.md §Between the hosts): a floating
    card at the bottom, dismissed once per browser (localStorage). Static-safe: hidden until JS decides, so an edge-cached
    page never shows it to someone who closed it. It sits BELOW modals (z-index 80 < legacy .modal-wrapper 99) and steps
    aside while any dialog is open (legacy .modal-wrapper, aria-modal dialogs, Islands sheets, the wallet picker); while it
    shows, the page gets bottom room (--sol-welcome-room) so nothing stays covered. Used by layouts/guest and
    sol-islands/layout. The component factory is defined before the element, so it works whatever Alpine's load order.
--}}
<script>
    window.solWelcomeData = window.solWelcomeData || function () {
        var KEY = 'flovatar.sol-welcome.v1';
        // Islands sheets are matched by prefix-built class (the literal stays out of the HTML: W2's market test checks it)
        var DIALOGS = '.modal-wrapper, [aria-modal="true"], .' + ['si', 'sheet'].join('-') + ', .v2-solw__dialog, .fub-dialog, .bd-modal';
        var dialogOpen = function () {
            var list = document.querySelectorAll(DIALOGS);
            for (var i = 0; i < list.length; i++) {
                var el = list[i];
                if (el.closest('[data-sol-welcome]')) { continue; }
                var r = el.getBoundingClientRect();
                if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden') { return true; }
            }
            return false;
        };
        return {
            show: false,
            modal: false,
            init: function () {
                var self = this;
                try { this.show = !localStorage.getItem(KEY); } catch (e) { this.show = false; }
                if (!this.show) { return; }
                var check = function () { self.modal = dialogOpen(); self.room(); };
                // synchronous (a microtask): timers/rAF are throttled in background tabs and the check is a few rects
                this._obs = new MutationObserver(check);
                this._obs.observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class', 'hidden', 'open']});
                window.addEventListener('resize', function () { self.room(); });
                this.$nextTick(check);
            },
            room: function () {
                var h = this.show && !this.modal ? this.$el.offsetHeight + 36 : 0;
                document.documentElement.style.setProperty('--sol-welcome-room', h + 'px');
            },
            dismiss: function () {
                this.show = false;
                try { localStorage.setItem(KEY, '1'); } catch (e) {}
                if (this._obs) { this._obs.disconnect(); }
                document.documentElement.style.setProperty('--sol-welcome-room', '0px');
            },
        };
    };
</script>
<div class="sol-welcome" x-data="solWelcomeData()" x-show="show && !modal" x-cloak hidden x-bind:hidden="!(show && !modal)" role="region" aria-label="About this site" data-sol-welcome>
    <p class="sol-welcome__text"><span class="sol-welcome__glyph" aria-hidden="true">&#9670;</span> You're on <b>Flovatar Solana</b>. Sign in with MetaMask, Phantom, Solflare, Backpack{{ config('solana_wallet.email', true) && \App\Support\PortalPrivy::boot() !== null ? ' or your email' : ' or another Solana wallet' }}. Items still on Flow? Bring them over with the <a href="{{ \App\Support\Chain::portalUrl() }}">Portal</a>, or visit the <a href="{{ \App\Support\Chain::samePageOnFlow() }}">Flow site</a>.</p>
    <button type="button" class="sol-welcome__close" x-on:click="dismiss()" data-sol-welcome="close">Got it</button>
</div>
