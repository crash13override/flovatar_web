<?php

namespace App\Http\Controllers;

use App\Support\FlobitCombos;

/**
 * Flobit combos page (/flobits/combos): every combo released with the new Flobits, each with its pieces and a live
 * preview of the same Flovatar without and with the combo (App\Support\FlobitCombos). Static shell on the headless
 * site (StaticSiteBuilder::SHELLS); the previews are composed in the browser from the SVGs printed here.
 */
class FlobitCombosController extends Controller
{
    public function __invoke()
    {
        abort_unless(FlobitCombos::pageEnabled(), 404);

        return view('flobit-combos', [
            'combos' => FlobitCombos::combos(),
            'pieces' => FlobitCombos::pieces(),
            'payload' => FlobitCombos::payload(),
        ]);
    }
}
