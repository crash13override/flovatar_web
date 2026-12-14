{{-- v2 homepage hero: the stage. The rail and the bill are rendered here (first pick on the bill); resources/js/home-v2
     builds the layered Flovatar from its SVG and runs the teleport. Without JS the first pick shows as a plain image. --}}
<section class="hv-hero" id="hv-hero" aria-roledescription="carousel" aria-label="Flovatars of the Week">
    <div class="hv-hero__bg" aria-hidden="true"></div>

    <div class="hv-hero__head">
        <p class="hv-kicker"><svg class="hv-ico hv-ico--fill"><use href="#hv-i-star"/></svg>Picked by the community</p>
        <h1 class="hv-hero__h1" id="hv-h1"><span>Flovatar </span><span class="hv-o">of the </span><span>Week</span></h1>
    </div>

    <div class="hv-hero__type" aria-hidden="true">
        <div class="hv-bigname" id="hv-bigname"><div class="hv-bn hv-bn--base"></div><div class="hv-bn hv-bn--hot"></div></div>
        <span id="hv-bigprobe"></span>
    </div>

    <div class="hv-arena" id="hv-arena">
        <div class="hv-fvbox" id="hv-fvbox">
            <div class="hv-cone"></div>
            <div class="hv-floor" id="hv-floor"></div>
            <div class="hv-impact" aria-hidden="true"><i class="hv-impact__rays" id="hv-rays"></i><i class="hv-impact__ring" id="hv-ring"></i></div>
            <div class="hv-fvwrap" id="hv-fvwrap" role="img" aria-label="{{ $hvFirst ? $hvFirst['name'].', Flovatar #'.$hvFirst['id'].', owned by '.$hvFirst['owner'] : '' }}">
@if($hvFirst)
                <noscript><img class="hv-fvstatic" src="{{ $hvFirst['svg'] }}" alt=""></noscript>
@endif
            </div>
            <div class="hv-cssbeam" id="hv-cssbeam" aria-hidden="true"></div>
        </div>
    </div>

    <aside class="hv-bill" id="hv-bill" aria-live="polite">
        <p class="hv-bill__count" aria-hidden="true"><span id="hv-countNow">01</span><small id="hv-countSub">of {{ count($lineup) }} on the line-up</small></p>
        <div class="hv-card hv-bill__card">
            <span class="hv-tag hv-tag--solid" id="hv-billTag">{{ $hvFirst['tag'] ?? 'Flovatar of the Week' }}</span>
            <p class="hv-bill__name"><a id="hv-billName" href="{{ $hvFirst ? '/flovatars/'.$hvFirst['id'] : '#' }}">{{ $hvFirst['name'] ?? '' }}</a></p>
            <p class="hv-bill__meta"><b id="hv-billId">{{ $hvFirst ? '#'.$hvFirst['id'] : '' }}</b><span>Owner <b id="hv-billOwner">{{ $hvFirst['owner'] ?? '' }}</b></span></p>
            <div class="hv-bill__ctl">
                <button class="hv-ctl" type="button" id="hv-prev" aria-label="Previous Flovatar"><svg class="hv-ico"><use href="#hv-i-back"/></svg></button>
                <button class="hv-ctl" type="button" id="hv-next" aria-label="Next Flovatar"><svg class="hv-ico"><use href="#hv-i-arrow"/></svg></button>
                <button class="hv-ctl" type="button" id="hv-toggle" aria-label="Pause autoplay" aria-pressed="false"><svg class="hv-ico hv-ico--fill"><use id="hv-toggleIco" href="#hv-i-pause"/></svg></button>
                <p class="hv-bill__auto" aria-hidden="true"><span id="hv-autoState">Up next</span><b id="hv-autoNext">&nbsp;</b></p>
            </div>
            <span class="hv-bill__bar" aria-hidden="true"><i id="hv-bar"></i></span>
        </div>
    </aside>

    <div class="hv-lineup" id="hv-lineup">
        <div class="hv-lineup__head">
            <h2 class="hv-lineup__title">The line-up</h2>
            <p class="hv-lineup__hint"><span id="hv-railCount">{{ count($lineup) }}</span> community picks, waiting for another turn. Tap one to beam it in.</p>
            <div class="hv-lineup__cta"><a class="hv-btn hv-btn--sm hv-btn--ghost" href="{{ $hvSubmit ?: '#hv-community' }}" @if($hvSubmit) target="_blank" rel="noopener" @endif>Submit yours for Flovatar of the Week<svg class="hv-ico"><use href="#hv-i-arrow"/></svg></a></div>
        </div>
        <ol class="hv-rail" id="hv-rail" style="--hv-slots: {{ count($lineup) + 1 }}">
@foreach($lineup as $i)
            <li><button class="hv-slot" type="button" data-i="{{ $i }}" aria-label="Beam in {{ $picks[$i]['name'] }}, Flovatar #{{ $picks[$i]['id'] }}">
                <span class="hv-slot__tile"><img class="hv-slot__img" src="{{ $picks[$i]['thumb'] }}" data-fb="{{ $picks[$i]['svg'] }}" onerror="if(this.dataset.fb&&this.src.indexOf(this.dataset.fb)<0){this.src=this.dataset.fb}" alt="" width="92" height="92" decoding="async"><span class="hv-slot__charge"></span>
                <svg class="hv-slot__ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="100" height="100" pathLength="1"/></svg></span>
                <span class="hv-slot__flag" aria-hidden="true">Up next</span><span class="hv-slot__id">#{{ $picks[$i]['id'] }}</span></button></li>
@endforeach
            <li><a class="hv-slot hv-slot--you" href="{{ $hvSubmit ?: '#hv-community' }}" @if($hvSubmit) target="_blank" rel="noopener" @endif aria-label="Submit yours for Flovatar of the Week"><span class="hv-slot__tile" aria-hidden="true">+</span><span class="hv-slot__id">Yours?</span></a></li>
        </ol>
    </div>

    <div class="hv-hero__pitch">
        <p class="hv-umbrella">Your creativity powers the Megaverse. <b>Again.</b></p>
        <div class="hv-hero__ctas">
@if($hvPortal ?? false)
            <a class="hv-btn" href="/portal" data-portal-cta="hero">Open the Portal</a>
@else
            <a class="hv-btn" href="{{ route('builder') }}">Create your Flovatar</a>
@endif
@if($hvOn['solana'])
            {{-- the Portal takes the secondary slot with a short label: a third button or "Visit the Portal" wraps the row and
                 the pitch climbs over the title (1280-1440 px wide, measured) --}}
            <a class="hv-btn hv-btn--ghost" href="{{ \App\Support\SolanaPointers::portalHref() }}" data-portal="hero">The Portal</a>
@else
            <a class="hv-btn hv-btn--ghost" href="#hv-community">Explore</a>
@endif
        </div>
    </div>

    <canvas class="hv-gl" id="hv-gl" aria-hidden="true"></canvas>
    <svg class="hv-fx" id="hv-fx" aria-hidden="true">
        <path class="hv-t" id="hv-inT" pathLength="1"/><path class="hv-g" id="hv-inG" pathLength="1"/><path class="hv-c" id="hv-inC" pathLength="1"/>
    </svg>
    <i class="hv-spark" id="hv-sparkIn" aria-hidden="true"></i>
</section>
