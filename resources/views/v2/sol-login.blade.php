{{--
    /login on the Solana host (LoginController::login, docs/SOLANA-SITE.md §Wallet): Sign In With Solana through the site
    wallet (window.FlovatarWallet). ?next=/path goes back there afterwards (same-site paths only). Static-safe.
--}}
<x-guest-layout>
    <section class="v2-sec v2-flow-only" x-data="{
        next: (() => { const n = new URLSearchParams(location.search).get('next') || '/'; return /^\/(?![\/\\])/.test(n) ? n : '/'; })(),
        busy: false,
        go() { window.location.href = this.next; },
        signIn() {
            if (!window.FlovatarWallet) { return; }
            this.busy = true;
            window.FlovatarWallet.connect().then(() => this.go()).catch(() => { this.busy = false; });
        },
    }" x-init="window.addEventListener('sol-wallet-change', (e) => { if (e.detail && e.detail.signedIn) { go(); } })" data-sol-login>
        <div class="v2-wrap">
            <p class="v2-kicker"><span aria-hidden="true">&#9670;</span> Flovatar Solana</p>
            <h1 class="v2-giant">Sign in</h1>
            <p class="v2-lede">Connect MetaMask, Phantom, Solflare, Backpack{{ config('solana_wallet.email', true) && \App\Support\PortalPrivy::boot() !== null ? ' or your email' : '' }} and sign a short message: it is free and sends no transaction.</p>
            <p class="v2-flow-only__ctas">
                <button type="button" class="v2-btn" x-on:click="signIn()" x-bind:disabled="busy" data-sol-login="go">Sign in with Solana</button>
                <a class="v2-btn v2-btn--ghost" href="{{ \App\Support\Chain::samePageOnFlow() }}">Flow wallet? Sign in on Flow</a>
            </p>
        </div>
    </section>
</x-guest-layout>
