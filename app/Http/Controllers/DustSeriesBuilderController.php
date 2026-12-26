<?php

namespace App\Http\Controllers;

use App\Models\Flovatar;
use App\Models\FlovatarComponent;
use App\Models\FlovatarTemplate;
use App\Models\Pack;
use Illuminate\Http\Request;
use Cache;

class DustSeriesBuilderController extends Controller
{
    /** The Likee series this page builds (the {series} part of the URL is not read). */
    public const SERIES = 2;

    public function __invoke()
    {
        // Luca 25 Dec 2026: while that series isn't on chain (no DustSeries row) the page would be an empty builder:
        // 301 to the live Likee builder. The Solana host's builders read their series from elsewhere
        // (App\Chain\Solana\RemoteTemplates), so they keep the page.
        $series = $this->getDustSeries(self::SERIES);
        if ($series->isEmpty() && ! \App\Support\Chain::isSolana()) {
            return redirect('/builder/dust', 301);
        }

        // Template SVGs come from a separate cacheable script (TemplateDataController).
        // Same rows/order/svg strings as before; only flow_metadata (unused by dust-builder.js) is left out.
        $templatesScript = $this->templatesScriptUrl('dust2');
        return view('builder-dust')->with(['templatesScript' => $templatesScript, 'series' => $series]);
    }
}
