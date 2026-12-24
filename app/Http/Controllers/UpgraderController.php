<?php

namespace App\Http\Controllers;

use App\Support\UpgraderPool;
use Illuminate\Http\Request;

/**
 * Flobit Upgrader page (/upgrader): what the Upgrader pool still holds per rarity (legendary first) + the picker that
 * trades 10 Flobits of the rarity below and 20 ĐUST for one of them (commit, then reveal; the transactions of the
 * collection page, resources/js/actions.js upgradeFlobits / revealFlobitUpgrades). Static shell on the headless site
 * (StaticSiteBuilder::SHELLS): the snapshot printed here is refreshed from GET /api/v2/upgrader/pool on load.
 */
class UpgraderController extends Controller
{
    public function __invoke()
    {
        return view('upgrader', ['pool' => UpgraderPool::snapshot()]);
    }

    /** GET /api/v2/upgrader/pool[?minHeight=N] (public, edge-cached 60 s by PublicApiCache). */
    public function pool(Request $request)
    {
        $min = $request->query('minHeight');
        $min = is_string($min) && ctype_digit($min) ? (int) $min : null;

        return response()->json(UpgraderPool::snapshot($min));
    }
}
