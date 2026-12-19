<x-guest-layout>
<x-slot name="title">FlovaChat · Talk with any Flovatar</x-slot>
<x-slot name="description">FlovaChat: talk with any Flovatar about anything. Every Flovatar has its own story and voice.</x-slot>
@push('og')
    <meta property="og:title" content="FlovaChat · Talk with any Flovatar" />
    <meta property="og:description" content="Every Flovatar comes to life with the FlovaChat device. Pick one and say hi!" />
    <meta property="og:url" content="{{ url('/chat') }}" />
    <meta property="og:site_name" content="Flovatar" />
    <meta property="og:image" content="https://flovatar.com/images/share.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://flovatar.com/images/share.png" />
@endpush
<section class="fc fc-showroom" data-flovachat="showroom">
    <div class="container">
        <p class="fc-eyebrow">FlovaChat</p>
        <h1 class="fc-title">Talk with any Flovatar</h1>
        <p class="fc-lead">Every Flovatar crash-landed on Earth with a story to tell. Pick one below, or open any Flovatar
            page and press <b>Chat</b>. Owners can unlock FlovaChat for Đ5,000 on their Flovatar's page (<b>Unlock chat</b>) to give it its own personality and voice.</p>
@if($testers['gated'])
        <p class="fc-note {{ $testers['tester'] ? '' : 'warn' }}" data-flovachat="tester-state">{{ $testers['tester']
            ? 'Tester mode is on in this browser: you can chat with any wallet you connect.'
            : 'FlovaChat is in private testing right now. It opens for everyone soon!' }}</p>
@endif

        @if($cards->isEmpty())
        <p class="fc-note">{{ ($unlockedOnly ?? false) ? 'No Flovatar has unlocked FlovaChat yet. Own one? Open its page and press Unlock chat.' : 'No Flovatar has written its greeting yet. Open any Flovatar page and press Chat.' }}</p>
        @endif
        <div class="fc-grid">
            @foreach($cards as $card)
            <a class="fc-card" href="/chat/{{ $card['flow_id'] }}" data-flovachat="card">
                <div class="fc-bubble-slot"><div class="fc-bubble"><span class="fc-bubble-text">{{ $card['description'] }}</span></div></div>
                <img class="fc-card-img" loading="lazy" src="/api/image/nobg/{{ $card['flow_id'] }}" alt="{{ $card['name'] !== '' ? $card['name'] : 'Flovatar #'.$card['flow_id'] }}" />
                <span class="fc-card-name">{{ $card['name'] !== '' ? $card['name'] : 'Flovatar #'.$card['flow_id'] }}</span>
            </a>
            @endforeach
        </div>
    </div>
</section>
</x-guest-layout>
