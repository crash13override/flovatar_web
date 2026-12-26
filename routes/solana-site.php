<?php

use App\Http\Controllers\Solana\ApiController;
use App\Http\Controllers\Solana\BuilderController;
use App\Http\Controllers\Solana\CollectionController;
use App\Http\Controllers\Solana\ItemController;
use App\Http\Controllers\Solana\ShowroomController;
use Illuminate\Support\Facades\Route;

/*
 * Solana data pages (config/solana_chain.php, docs/SOLANA-SITE.md §F2/F4). Registered by App\Chain\Solana\SolSite::routes()
 * from routes/web.php only while SOLANA_SITE_DATA=true, on the Solana host(s) only, BEFORE the Flow routes: on that host
 * these paths are the Solana versions, every other host keeps the Flow pages byte-identical.
 */
$b58 = '[1-9A-HJ-NP-Za-km-z]{32,44}';

Route::get('showroom', [ShowroomController::class, 'flovatars'])->name('sol.showroom');
Route::get('showroom/flobot', [ShowroomController::class, 'flobots'])->name('sol.showroom.flobot');
Route::get('showroom/dust-collectible', [ShowroomController::class, 'collectibles'])->name('sol.showroom.collectible');

Route::get('flovatars/{id}', [ItemController::class, 'flovatar'])->whereNumber('id')->name('sol.flovatar');
Route::get('flovatars/{id}/{address}', [ItemController::class, 'flovatar'])->whereNumber('id')->name('sol.flovatar.addr');
Route::get('flobots/{id}', [ItemController::class, 'flobot'])->whereNumber('id')->name('sol.flobot');
Route::get('flobots/{id}/{address}', [ItemController::class, 'flobot'])->whereNumber('id')->name('sol.flobot.addr');
Route::get('components/{id}', [ItemController::class, 'flobit'])->whereNumber('id')->name('sol.flobit');
Route::get('components/{id}/{address}', [ItemController::class, 'flobit'])->whereNumber('id')->name('sol.flobit.addr');
Route::get('collectibles/{id}', [ItemController::class, 'collectible'])->whereNumber('id')->name('sol.collectible');
Route::get('collectibles/{id}/{address}', [ItemController::class, 'collectible'])->whereNumber('id')->name('sol.collectible.addr');
Route::get('sol/image/flovatar/{id}.svg', [ItemController::class, 'flovatarSvg'])->whereNumber('id')->name('sol.image.flovatar');
Route::get('sol/image/flow-nobg/{id}.svg', [ItemController::class, 'flowNobgSvg'])->whereNumber('id')->middleware('throttle:600,1')->name('sol.image.flow-nobg');
Route::get('sol/image/{kind}/{id}.svg', [ItemController::class, 'composedSvg'])->where('kind', 'flobot|collectible')->whereNumber('id')->name('sol.image.composed');

// base58 only: a Flow address or a name on this host still reaches the Flow collection routes
Route::get('collection/{address}', [CollectionController::class, 'show'])->where('address', $b58)->name('sol.collection');
Route::get('my-collection', [CollectionController::class, 'mine'])->name('sol.my-collection');

// Builders (SOLANA_BUILDERS, config/solana_builders.php): sol.* names win over the Flow-only list (config/solana_site.php)
if (\App\Chain\Solana\SolSite::buildersEnabled()) {
    Route::get('builder', [BuilderController::class, 'flovatar'])->name('sol.builder');
    Route::get('builder/flobot', [BuilderController::class, 'flobot'])->name('sol.builder.flobot');
    Route::get('flobot/builder', [BuilderController::class, 'flobot'])->name('sol.flobot.builder');
    Route::get('builder/dust', [BuilderController::class, 'likee'])->name('sol.builder.dust');
    Route::get('builder/dust/{series}', [BuilderController::class, 'likee'])->whereNumber('series')->name('sol.builder.dust.series');
    // the drip + Claim button live on W1's ĐUST page (/dust, resources/views/sol-w1/dust-panel.blade.php)
    Route::redirect('dust/claim', '/dust', 302)->name('sol.dust.claim');
}

// Flobit Upgrader page (SOLANA_UPGRADER, App\Chain\Solana\UpgraderPool): the Flow /upgrader UI on the Solana program; the
// sol.* name wins over the Flow-only list (and Chain::servedOnSolana drops 'upgrader' from it on this host)
if (\App\Chain\Solana\UpgraderPool::enabled()) {
    Route::get('upgrader', [\App\Http\Controllers\Solana\UpgraderController::class, 'show'])->name('sol.upgrader');
    Route::get('sol/api/upgrader/pool', [\App\Http\Controllers\Solana\UpgraderController::class, 'pool'])->middleware('throttle:240,1')->name('sol.api.upgrader.pool');
    Route::get('sol/image/template/{id}.svg', [\App\Http\Controllers\Solana\UpgraderController::class, 'templateSvg'])->whereNumber('id')->middleware('throttle:600,1')->name('sol.image.template');
}

Route::prefix('sol/api')->middleware('throttle:240,1')->group(function () use ($b58) {
    Route::get('showroom', [ShowroomController::class, 'api'])->name('sol.api.showroom');
    Route::get('item/{kind}/{id}', [ApiController::class, 'item'])->where('kind', '[a-z]+')->whereNumber('id')->name('sol.api.item');
    Route::get('wallet/{address}', [ApiController::class, 'wallet'])->where('address', $b58)->name('sol.api.wallet');
    Route::get('collection/{address}', [CollectionController::class, 'api'])->where('address', $b58)->middleware('throttle:60,1')->name('sol.api.collection');
    Route::post('rpc', [ApiController::class, 'rpc'])->middleware('throttle:300,1')->name('sol.api.rpc');
    Route::post('send', [ApiController::class, 'send'])->middleware('throttle:sol-send')->name('sol.api.send');
});
// Helius webhook: no throttle by IP (Helius delivers from a few addresses); the authHeader secret is the gate
Route::post('sol/api/webhook', [ApiController::class, 'webhook'])->name('sol.api.webhook');
