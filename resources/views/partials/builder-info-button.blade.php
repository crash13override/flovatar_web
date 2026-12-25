{{-- "?" in the machine's button row: opens the builder's "How this builder works" box (partials/builder-info). Flow hosts only. --}}
@unless(\App\Support\Chain::isSolana())
<li class="bld-info-li"><button type="button" class="btn btn-lilac btn-icon bld-info-btn" @click.prevent.stop="$dispatch('builder-info-open')" title="How this builder works" aria-label="How this builder works" data-builder-info="open"><span class="inner">?</span></button></li>
@endunless
