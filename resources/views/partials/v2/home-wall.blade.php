{{-- v2 homepage, section 02: the community wall. Every tile beams its Flovatar to the stage (resources/js/home-v2);
     without JS (or with a modifier key) it opens the Flovatar page. With the full list (24 picks incl. the four poster
     Flovatars) the desktop grid is the mockup's pinned 10 × 4 layout; shorter lists (testnet) flow unpinned. --}}
@php
    $hvN = count($picks);
    $hvPoster = [3980 => ['p', 'a'], 638 => ['v', 'b'], 4927 => ['y', 'c'], 5020 => ['s', 'd']];
    $hvIds = array_column($picks, 'id');
    $hvFull = $hvN >= 24 && ! array_diff(array_keys($hvPoster), $hvIds);
    $hvBig = []; // pick index => [skin, pin|null]
    if ($hvFull) {
        foreach ($hvPoster as $id => $def) {
            $hvBig[array_search($id, $hvIds, true)] = $def;
        }
    } else {
        $hvD = 0;
        for ($d = min(4, intdiv($hvN, 4)); $d >= 0; $d--) {
            if (($hvN + 4 + 3 * $d) % 10 === 0) { $hvD = $d; break; }
            if ($d === 0) { $hvD = min(4, intdiv($hvN, 5)); }
        }
        $skins = ['p', 'v', 'y', 's'];
        foreach ([0, 5, 2, 3] as $k => $pos) {
            if (count($hvBig) < $hvD && isset($lineup[$pos])) {
                $hvBig[$lineup[$pos]] = [$skins[$k], null];
            }
        }
    }
    $hvOrder = range(0, max(0, $hvN - 1));
    usort($hvOrder, fn ($a, $b) => ((($a * 7 + 3) % max(1, $hvN)) <=> (($b * 7 + 3) % max(1, $hvN))) ?: ($a <=> $b));
    $hvTiles = []; $k = 0;
    foreach ($hvN ? $hvOrder : [] as $i) {
        $big = $hvBig[$i] ?? null;
        $cls = $big ? 'hv-tile--2 hv-tile--'.$big[0].($big[1] ? ' hv-tile--'.$big[1] : '') : ['', 'hv-tile--c1', 'hv-tile--c2'][$k++ % 3];
        $hvTiles[] = ['i' => $i, 'cls' => $cls, 'big' => (bool) $big];
    }
    $hvYou = ['you' => true, 'cls' => $hvFull ? 'hv-tile--e' : ''];
    if ($hvFull) {
        array_splice($hvTiles, 13, 0, [$hvYou]);
    } else {
        // unpinned: small, small, big, small, YOU, big, small, then a big after every two smalls (dense grid fills the gaps)
        $smalls = array_values(array_filter($hvTiles, fn ($t) => ! $t['big']));
        $bigs = array_values(array_filter($hvTiles, fn ($t) => $t['big']));
        $hvTiles = [];
        foreach (['s', 's', 'b', 's', 'y', 'b', 's'] as $slot) {
            if ($slot === 'y') { $hvTiles[] = $hvYou; }
            elseif ($slot === 's' && $smalls) { $hvTiles[] = array_shift($smalls); }
            elseif ($slot === 'b' && $bigs) { $hvTiles[] = array_shift($bigs); }
        }
        while ($smalls || $bigs) {
            foreach ([1, 2] as $_) { if ($smalls) { $hvTiles[] = array_shift($smalls); } }
            if ($bigs) { $hvTiles[] = array_shift($bigs); }
        }
    }
@endphp
<section class="hv-sec hv-wall" id="hv-community">
    <div class="hv-wrap">
        <div class="hv-wall__top">
            <header class="hv-sh">
                <span class="hv-sh__idx">{{ $hvNum['wall'] ?? '02' }}</span><p class="hv-sh__kicker">The Showroom</p>
                <h2 class="hv-sh__title">Built by <em>you.</em></h2>
                <p class="hv-sh__lede">Every Flovatar on this wall belongs to someone in the community. Each week one of them takes the stage. Tap any to beam it up there now.</p>
            </header>
            <div class="hv-wall__act">
                <a class="hv-btn" href="{{ $hvSubmit ?: route('showroom') }}" @if($hvSubmit) target="_blank" rel="noopener" @endif>Submit yours for Flovatar of the Week</a>
                <a class="hv-lnk" href="{{ route('showroom') }}">Open the Showroom<svg class="hv-ico"><use href="#hv-i-arrow"/></svg></a>
            </div>
        </div>
        <div class="hv-mosaic{{ $hvFull ? ' is-pinned' : '' }}" id="hv-mosaic">
@foreach($hvTiles as $t)
@if(! empty($t['you']))
            <a class="hv-tile hv-tile--2 hv-tile--you {{ $t['cls'] }}" href="{{ $hvSubmit ?: route('showroom') }}" @if($hvSubmit) target="_blank" rel="noopener" @endif><strong>Your Flovatar here</strong><span>Submit for Flovatar of the Week<svg class="hv-ico"><use href="#hv-i-arrow"/></svg></span></a>
@else
@php($p = $picks[$t['i']])
            <a class="hv-tile {{ $t['cls'] }}" href="/flovatars/{{ $p['id'] }}" data-i="{{ $t['i'] }}" aria-label="Beam {{ $p['name'] }} to the stage">
                <img src="{{ $p['thumb'] }}" data-fb="{{ $p['svg'] }}" onerror="if(this.dataset.fb&&this.src.indexOf(this.dataset.fb)<0){this.src=this.dataset.fb}" alt="" width="300" height="300" loading="lazy" decoding="async">
                @if(! empty($p['legend']))<span class="hv-tile__legend" title="Discord legend: kept the community going">Legend</span>@endif
                @if($p['fotw'])<span class="hv-tile__star" title="Flovatar of the Week"><svg class="hv-ico hv-ico--fill"><use href="#hv-i-star"/></svg></span>@endif
                <span class="hv-tile__beam" aria-hidden="true">Beam to stage</span>
                <span class="hv-tile__id">{{ $t['big'] && $p['named'] ? $p['name'] : '#'.$p['id'] }}<small>{{ $p['owner'] }}</small></span></a>
@endif
@endforeach
        </div>
    </div>
</section>
