<?php

use App\Http\Controllers\JsonController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MarketplaceController;
use App\Http\Controllers\ShowroomController;
use App\Http\Controllers\FlobotShowroomController;
use App\Http\Controllers\BuilderController;
use App\Http\Controllers\BuilderSalesController;
use App\Http\Controllers\FlobotBuilderController;
use App\Http\Controllers\AsteroidBuilderController;
use App\Http\Controllers\FlobotBuilderSalesController;
use App\Http\Controllers\PackController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\FlovatarController;
use App\Http\Controllers\FlobotController;
use App\Http\Controllers\FlovatarImageController;
use App\Http\Controllers\TemplateImageController;
use App\Http\Controllers\FlobotImageController;
use App\Http\Controllers\FlobotTemplateImageController;
use App\Http\Controllers\FlovatarComponentController;
use App\Http\Controllers\CollectionController;
use App\Http\Controllers\CollectionFindController;
use App\Http\Controllers\CollectionApiController;
use App\Http\Controllers\HomeController;
use \App\Http\Controllers\DownloadController;
use \App\Http\Controllers\TwitterController;
use \App\Http\Controllers\LoginController;
use \App\Http\Controllers\SubscriberController;
use \App\Http\Controllers\GraffleController;
use \App\Http\Controllers\SearchController;
use \App\Http\Controllers\SearchTransactionController;
use \App\Http\Controllers\SearchFlovatarController;
use \App\Http\Controllers\SearchFlobotController;
use \App\Http\Controllers\RedirectController;
use \App\Http\Controllers\MemeController;
use \App\Http\Controllers\TreasureHuntingController;
use \App\Http\Controllers\FubController;
use \App\Http\Controllers\FubTestController;
use \App\Http\Controllers\DustAccessoryController;
use \App\Http\Controllers\DustCollectibleController;
use \App\Http\Controllers\DustCollectibleShowroomController;
use \App\Http\Controllers\SearchDustCollectibleController;
use \App\Http\Controllers\DustCollectibleImageController;
use \App\Http\Controllers\DustTemplateImageController;
use \App\Http\Controllers\AsteroidImageController;
use \App\Http\Controllers\AsteroidTemplateImageController;
use \App\Http\Controllers\DustBuilderController;
use \App\Http\Controllers\DustSeriesBuilderController;
use \App\Http\Controllers\DustTokenController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// The Portal (one-way Flow -> Solana migration, config/portal.php, docs/PORTAL.md): /portal everywhere it is enabled, and
// the root of the portal host (e.g. solana.flovatar.com). Registered before 'home' so the host route wins there.
// With SOLANA_HOME_V2=true (config/solana_site.php) the root of the Solana host is the v2 homepage instead ('home', with
// the Portal call to action) and the Portal lives at /portal only.
if (config('portal.enabled')) {
    $portalHomeIsV2 = \App\Support\Chain::solanaHomeV2() && \App\Support\Chain::forHost(config('portal.host')) === \App\Support\Chain::SOLANA;
    if (config('portal.host') && ! $portalHomeIsV2) {
        Route::domain(config('portal.host'))->get('/', \App\Http\Controllers\PortalController::class)->name('portal.home');
    }
    Route::get('portal', \App\Http\Controllers\PortalController::class)->name('portal');
}

// Solana host robots.txt + sitemap.xml (App\Http\Controllers\SolanaSeoController, docs/SOLANA-SITE.md §SEO): host-bound,
// so the Flow host keeps public/robots.txt and the headless sitemap.
foreach (\App\Support\Chain::solanaHosts() as $solSeoI => $solSeoHost) {
    Route::domain($solSeoHost)->group(function () use ($solSeoI) {
        Route::get('robots.txt', [\App\Http\Controllers\SolanaSeoController::class, 'robots']);
        Route::get('sitemap.xml', [\App\Http\Controllers\SolanaSeoController::class, 'sitemap']);
        // /get-started left the Flow site (testnet reveal cleanup, 737c83b); the Solana host keeps its chain-aware page
        Route::view('get-started', 'getstarted')->name($solSeoI === 0 ? 'getstarted' : 'h'.$solSeoI.'.getstarted');
    });
}

// Browser JSON-RPC proxy of the Solana host(s) (config/solana_rpc_proxy.php, docs/SOLANA-SITE.md §RPC proxy): web3.js
// Connections on those pages (FUB studio …) read/send through POST /sol/rpc and the server's keyed RPC, never a public
// RPC from the browser. Host-bound, stateless (no session/CSRF: the allowlist + signatures are the gate).
if (config('solana_rpc_proxy.enabled', true)) {
    $solRpcHosts = \App\Support\Chain::solanaHosts();
    if (\App\Support\SolFub::active()) {
        $solRpcHosts[] = \App\Support\SolFub::host();
    }
    if (config('solana_islands.enabled') && config('solana_islands.host')) {
        $solRpcHosts[] = strtolower((string) config('solana_islands.host'));
    }
    foreach (array_values(array_unique(array_filter($solRpcHosts))) as $solRpcI => $solRpcHost) {
        Route::domain($solRpcHost)->post(config('solana_rpc_proxy.path', 'sol/rpc'), \App\Http\Controllers\Solana\RpcProxyController::class)
            ->middleware('throttle:'.(int) config('solana_rpc_proxy.reads_per_minute', 600).',1')
            ->withoutMiddleware([\App\Http\Middleware\StartSession::class, \Illuminate\Session\Middleware\AuthenticateSession::class,
                \Illuminate\View\Middleware\ShareErrorsFromSession::class, \App\Http\Middleware\VerifyCsrfToken::class])
            ->name($solRpcI === 0 ? 'sol.rpc' : 'sol.rpc.'.$solRpcI);
    }
}

// Asteroid Islands on Solana (config/solana_islands.php, docs/SOLANA-ISLANDS.md): /islands of the Solana host only,
// registered before the Flow islands routes so that host gets the Solana pages and every other host keeps the Flow ones.
if (config('solana_islands.enabled') && config('solana_islands.host')) {
    Route::domain(config('solana_islands.host'))->group(__DIR__.'/solana-islands.php');
}

// Flovatar market on Solana (config/solana_market.php, docs/SOLANA-MARKET.md): /market + /get-dust of the Solana host
// only, registered before the Flow marketplace routes so every other host keeps the Flow pages.
if (config('solana_market.enabled') && config('solana_market.host')) {
    Route::domain(config('solana_market.host'))->group(__DIR__.'/solana-market.php');
}

// FUB on Solana (config/solfub.php, docs/SOLANA-FUB.md): host-only (SOLANA_FUB_HOST), off by default. Registered before
// the Flow FUB routes so that host gets the Solana /fub pages while every other host keeps the Flow ones unchanged.
if (\App\Support\SolFub::active()) {
    require __DIR__.'/solfub.php';
}

// Solana data pages (config/solana_chain.php, docs/SOLANA-SITE.md §F2/F4): showroom / collection / item pages of the
// Solana host(s) read Solana. Off unless SOLANA_SITE_DATA=true; registered before the Flow routes, Solana host only.
\App\Chain\Solana\SolSite::routes(__DIR__.'/solana-site.php');
// W1 Solana pages on the same switch: rankings, /transactions/{address} from the index, the ĐUST page's wallet JSON
\App\Chain\Solana\SolSite::routes(__DIR__.'/solana-w1.php');
// Wallet of the Solana host (SOLANA_WALLET_PAGE, default on; docs/SOLANA-SITE.md §Wallet page): /wallet, Send SOL / ĐUST
// relay, devnet test-SOL faucet. Solana host(s) only: with SOLANA_SITE_HOST empty nothing is registered.
if (\App\Chain\Solana\WalletKit::pageEnabled()) {
    foreach (\App\Support\Chain::solanaHosts() as $solWalletI => $solWalletHost) {
        Route::domain($solWalletHost)->name($solWalletI === 0 ? '' : 'h'.$solWalletI.'.')->group(__DIR__.'/solana-wallet.php');
    }
}
// W1 Flow-host links to Solana (SOLANA_FLOW_CROSSLINKS, default off): "Moved to Solana" + "On Solana: N items" JSON
if (\App\Support\FlowCrosslinks::enabled()) {
    require __DIR__.'/flow-crosslinks.php';
}

Route::get('/', HomeController::class)->name('home');
// flovatar.com/portal (PORTAL_PAGE_MODE, docs/PORTAL-PAGE.md): always registered, 404 while the mode is off (the flip is
// env + config:cache, no route cache change). Notify form: per-IP + per-address limits in the controller.
// Not where the Portal itself is enabled (PORTAL_ENABLED: the Solana host, /portal = the crossing UI above): the same URI
// registered here would replace that route.
if (! config('portal.enabled')) {
    Route::get('portal', [\App\Http\Controllers\PortalPageController::class, 'show'])->name('portal.page');
}
Route::post('portal/notify', [\App\Http\Controllers\PortalPageController::class, 'notify'])->name('portal.notify');
Route::get('builder', BuilderController::class)->name('builder');
// one Flobot builder URL (Luca 25 Dec 2026): the old alias 301s here; the static site has a redirect page for it
// (StaticSiteBuilder::REDIRECTS). The Solana host's own flobot/builder route (routes/solana-site.php) is matched first.
Route::permanentRedirect('flobot/builder', '/builder/flobot')->name('flobot.builder');
Route::get('builder/flobot', FlobotBuilderController::class)->name('builder.flobot');
Route::get('builder/dust', DustBuilderController::class)->name('builder.dust');
Route::get('builder/asteroid', AsteroidBuilderController::class)->name('builder.asteroid');
Route::get('builder/dust/{series}', DustSeriesBuilderController::class)->name('builder.dust.series');
Route::get('fub', FubController::class)->name('fub');
Route::get('fub-test', FubTestController::class)->name('fub.test');
Route::post('builder/search', BuilderSalesController::class)->name('builder.search');
Route::post('flobot/builder/search', FlobotBuilderSalesController::class)->name('flobot.builder.search');
Route::post('subscribe', [SubscriberController::class,'store'])->name('subscribe')->middleware('throttle:5,1');
// Legacy Graffle webhook: replaced by the built-in indexer (flow:catchup / flow:stream).
if(config('services.graffle.enabled')){
    Route::post('graffle', GraffleController::class)->name('grafflepost');
}
Route::get('search', SearchController::class)->name('search');
Route::post('search', SearchController::class)->name('searchpost');
Route::get('marketplace', MarketplaceController::class)->name('marketplace');
Route::get('meme-maker', MemeController::class)->name('mememaker');

Route::get('treasure-hunting', [TreasureHuntingController::class, 'index'])->name('treasurehunting');
Route::post('treasure-hunting', [TreasureHuntingController::class, 'verify'])->name('treasurehuntingverify');

Route::get('collection/api/', [CollectionApiController::class,'latest'])
    ->where('address','0x([a-f0-9]{16})')
    ->name('collectionapi');

Route::get('collection/api/{address}', [CollectionApiController::class,'address'])
    ->where('address','0x([a-f0-9]{16})')
    ->name('collectionapiaddress');

Route::get('templates/svg/{templateId}.svg', [DownloadController::class,'templateSvg'])
    ->whereNumber('templateId')
    ->name('templatesvg');

// Template list with SVGs as a versioned, long-cacheable script (builders, Flovatar/Flobot pages)
Route::get('templates/data/{set}.js', \App\Http\Controllers\TemplateDataController::class)
    ->where('set', 'series1|flobot|dust|dust2')
    ->name('templates.data');


Route::get('api/image/{flovatarId}', [FlovatarImageController::class,'svg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapi');
Route::get('api/image/nobg/{flovatarId}', [FlovatarImageController::class,'svgNoBg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapinobg');

Route::get('api/image/template/{templateId}', TemplateImageController::class)
    ->whereNumber('templateId')
    ->name('templateimageapi');


Route::get('api/image/flobot/{flobotId}', [FlobotImageController::class,'svg'])
    ->whereNumber('flobotId')
    ->name('flobotimageapi');
Route::get('api/image/flobot/nobg/{flobotId}', [FlobotImageController::class,'svgNoBg'])
    ->whereNumber('flobotId')
    ->name('flobotimageapinobg');
Route::get('api/image/flobot/template/{templateId}', FlobotTemplateImageController::class)
    ->whereNumber('templateId')
    ->name('flobottemplateimageapi');


Route::get('api/image/collectible/{collectibleId}', [DustCollectibleImageController::class,'svg'])
    ->whereNumber('collectibleId')
    ->name('collectibleimageapi');
// Psyche background: the collectible without its Flovatar background (page live preview of another background)
Route::get('api/image/collectible/{collectibleId}/nobg', [DustCollectibleImageController::class,'svgNoBg'])
    ->whereNumber('collectibleId')
    ->name('collectibleimageapi.nobg');
Route::get('api/image/collectible/template/{templateId}', DustTemplateImageController::class)
    ->whereNumber('templateId')
    ->name('collectibletemplateimageapi');

Route::get('api/image/asteroid/{asteroidId}', [AsteroidImageController::class,'svg'])
    ->whereNumber('asteroidId')
    ->name('asteroidimageapi');
Route::get('api/image/asteroid/template/{templateId}', AsteroidTemplateImageController::class)
    ->whereNumber('templateId')
    ->name('asteroidtemplateimageapi');

Route::get('api/image/gif/{flovatarId}', [FlovatarImageController::class,'gif'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapigif');
Route::get('api/image/gif/nobg/{flovatarId}', [FlovatarImageController::class,'gifNoBg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapigifnobg');

Route::get('api/image/png/{flovatarId}', [FlovatarImageController::class,'png'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapipng');
Route::get('api/image/png/nobg/{flovatarId}', [FlovatarImageController::class,'pngNoBg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapipngnobg');

Route::get('api/image/jpg/{flovatarId}', [FlovatarImageController::class,'jpg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapijpg');
// Static renders (resvg -> R2): full.png | full.jpg | nobg.png | thumb.jpg | og.jpg
Route::get('api/image/r/{type}/{flowId}/{variant}', \App\Http\Controllers\RenderedImageController::class)
    ->where('type', 'flovatar|flobot|collectible|template|island')
    ->whereNumber('flowId')
    ->where('variant', 'full\.png|full\.jpg|nobg\.png|thumb\.jpg|og\.jpg|anim\.gif|anim\.mp4')
    ->name('renderedimage');

Route::get('api/image/mp4/{flovatarId}', [FlovatarImageController::class,'mp4'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapimp4');
Route::get('api/image/mp4/nobg/{flovatarId}', [FlovatarImageController::class,'mp4NoBg'])
    ->whereNumber('flovatarId')
    ->name('flovatarimageapimp4nobg');



Route::get('showroom', ShowroomController::class)->name('showroom');
Route::post('showroom/search', SearchFlovatarController::class)->name('searchflovatar');
Route::get('showroom/flobot', FlobotShowroomController::class)->name('showroom.flobot');
Route::post('showroom/flobot/search', SearchFlobotController::class)->name('searchflobot');
Route::get('showroom/dust-collectible', DustCollectibleShowroomController::class)->name('showroom.dustcollectible');
Route::post('showroom/dust-collectible/search', SearchDustCollectibleController::class)->name('searchdustcollectible');

Route::view('privacy', 'privacy')->name('privacy');


Route::get('pack/login', [PackController::class,'login'])->name('pack.login');

// Pack sales and reservations are disabled until they reopen with packs v2 (docs/PACK-SIGNING.md)
// (FLOVATAR_PACK_SALES_ENABLED); the 'packsales' middleware answers with a notice.
Route::middleware('packsales')->group(function () {
if(config('flovatar.isTest')){
    Route::get('pack', [PackController::class,'buyAll'])->name('pack.buy');
    Route::post('pack/reserve', [PackController::class,'reserve'])->name('pack.reserve')->middleware(['auth:sanctum', 'throttle:20,1']);
    Route::post('pack/purchased', [PackController::class,'purchased'])->name('pack.purchased');
    Route::get('pack/dust/buy', [PackController::class,'dustBuy'])->name('pack.dustbuy');

} else {
    Route::get('pack', [PackController::class,'home'])->name('pack');
    Route::get('pack/buy', [PackController::class,'buy'])->name('pack.buy')->middleware(['auth:sanctum', 'verified', 'queueit']);
    Route::get('pack/dust/buy', [PackController::class,'dustBuy'])->name('pack.dustbuy');
    Route::post('pack/reserve', [PackController::class,'reserve'])->name('pack.reserve')->middleware(['auth:sanctum', 'throttle:20,1']);
    Route::post('pack/purchased', [PackController::class,'purchased'])->name('pack.purchased')->middleware(['auth:sanctum', 'verified', 'queueit']);
    Route::post('sportpacks', [PackController::class,'sport'])->name('pack.sport')->middleware(['auth:sanctum', 'verified']);

}
});


Route::get('flovatars/json/{flovatarId}', [JsonController::class, 'flovatar'])->whereNumber('flovatarId');
Route::get('flobots/json/{flobotId}', [JsonController::class, 'flobot'])->whereNumber('flobotId');
Route::get('components/json/{componentId}',  [JsonController::class, 'component'])->whereNumber('componentId');
Route::get('collectibles/json/{collectibleId}', [JsonController::class, 'collectible'])->whereNumber('collectibleId');
// EVM-A (Flow EVM): accessory tokenURI + collection-level contractURI. KEPT after the bridge UI was removed (Dec 2026):
// the mainnet contracts' EVMBridgedMetadata / ERC-721 tokenURI + contractURI point at these JSON documents, and
// Flovatars, Flobits and Flobots are already bridged to Flow EVM on mainnet (KB notes/evm-recap-2026-12.md).
Route::get('accessories/json/{accessoryId}', [JsonController::class, 'accessory'])->whereNumber('accessoryId');
Route::get('evm/collections/{slug}.json', [JsonController::class, 'evmCollection'])->where('slug', '[a-z]+');

Route::get('flovatars/{flovatarId}', [RedirectController::class, 'flovatar']);
Route::get('flobots/{flobotId}', [RedirectController::class, 'flobot']);
Route::get('components/{componentId}',  [RedirectController::class, 'component']);
Route::get('collectibles/{collectibleId}', [RedirectController::class, 'collectible']);


Route::get('transactions/{address?}', TransactionController::class)
    ->where('address','0x([a-f0-9]{16})')
    ->name('transactions');

Route::post('transactions/search', SearchTransactionController::class)->name('searchtransaction');

Route::get('flovatars/{flovatarId}/{address}', FlovatarController::class)
    ->whereNumber('flovatarId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('flovatar');

Route::get('flobots/{flobotId}/{address}', FlobotController::class)
    ->whereNumber('flobotId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('flobot');


Route::get('collectibles/{collectibleId}/{address}', DustCollectibleController::class)
    ->whereNumber('flovatarId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('collectible');

Route::get('flovatars/{flovatarId}/{address}/download/svg', [DownloadController::class,'svg'])
    ->whereNumber('flovatarId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('flovatar-download-svg');

Route::get('flovatars/{flovatarId}/{address}/download/png', [DownloadController::class,'png'])
    ->whereNumber('flovatarId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('flovatar-download-png');

// Flobit TYPE page (one per template; prebuilt by headless:build, docs/HEADLESS.md)
Route::get('flobits/{templateId}', \App\Http\Controllers\FlobitTypeController::class)
    ->whereNumber('templateId')
    ->name('flobit-type');

Route::get('components/{componentId}/{address}', FlovatarComponentController::class)
    ->whereNumber('componentId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('flovatarcomponent');

Route::get('collection/{address}', CollectionController::class)
    ->where('address','0x([a-f0-9]{16})')
    ->name('collection');

Route::get('collection/{name}', CollectionFindController::class)
    ->name('collectionfind');



Route::get('dust/accessories/{accessoryId}/{address}', DustAccessoryController::class)
    ->whereNumber('accessoryId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('dustaccessory');


Route::get('api/dust/total-available', DustTokenController::class)
    ->name('dustavailable');



Route::get('/login', [LoginController::class,'login'])->name('login');
Route::get('/login/nonce', [LoginController::class,'nonce'])->name('login.nonce')->middleware('throttle:60,1');
Route::get('/csrf-token', [LoginController::class,'csrfToken'])->name('csrf.token')->middleware('throttle:60,1');
Route::post('/login', [LoginController::class,'submit'])->name('login.submit')->middleware('throttle:10,1');
Route::get('/logout', [LoginController::class,'logout'])->name('logout-get');

// Headless API v2 auth (session + CSRF like /login; the Worker proxies it on the frontend's own origin).
Route::prefix('api/v2/auth')->group(function () {
    Route::get('nonce', [\App\Http\Controllers\Api\V2\AuthController::class, 'nonce'])->name('api.v2.auth.nonce')->middleware('throttle:60,1');
    Route::get('csrf', [\App\Http\Controllers\Api\V2\AuthController::class, 'csrfToken'])->name('api.v2.auth.csrf')->middleware('throttle:60,1');
    Route::get('me', [\App\Http\Controllers\Api\V2\AuthController::class, 'me'])->name('api.v2.auth.me');
    Route::post('login', [\App\Http\Controllers\Api\V2\AuthController::class, 'loginJson'])->name('api.v2.auth.login')->middleware('throttle:10,1');
    Route::post('logout', [\App\Http\Controllers\Api\V2\AuthController::class, 'logoutJson'])->name('api.v2.auth.logout');
});


Route::get('twitter/login', [TwitterController::class,'login'])->name('twitter.login');
Route::get('twitter/callback', [TwitterController::class,'callback'])->name('twitter.callback');
Route::get('twitter/error', [TwitterController::class,'error'])->name('twitter.error');
Route::get('twitter/logout', [TwitterController::class,'logout'])->name('twitter.logout');
Route::get('twitter/webhook', [TwitterController::class,'webhook'])->name('twitter.webhook');

Route::get('flovatars/{flovatarId}/{address}/twitter', [TwitterController::class,'setProfileImage'])
    ->whereNumber('flovatarId')
    ->where('address','0x([a-f0-9]{16})')
    ->name('twitter.profile');


Route::view('flovatar-detail', 'flovatar-detail')->name('flovatar-detail');
Route::view('flovatar-detail-non-owner', 'flovatar-detail-non-owner')->name('flovatar-detail-non-owner');
Route::view('flobit-detail-owner', 'flobit-detail-owner')->name('flobit-detail-owner');
Route::view('flobit-detail-owner-gift-panel', 'flobit-detail-owner-gift-panel')->name('flobit-detail-owner-gift-panel');
Route::view('builder-psyche', 'builder-psyche')->name('builder-psyche');
Route::view('my-collection', 'my-collection')->name('my-collection');
Route::view('explore', 'explore')->name('explore');
Route::view('dust', 'dust')->name('dust');
// Flobit Upgrader page: pool availability per rarity + 10 → 1 upgrade picker (App\Support\UpgraderPool)
Route::get('upgrader', \App\Http\Controllers\UpgraderController::class)->name('upgrader');
Route::view('story', 'story')->name('story');
// Not-found page of the static headless site (stored as 404.html by headless:build).
Route::view('__headless_404', 'headless.404')->name('headless.404');


// FlovaChat (config/flovachat.php, CHAT_ENABLED; KB notes/flovachat-relaunch-PLAN.md). On: showroom, chat page and the
// session-bound chat endpoints (wallet login required to send / listen / edit; spend guards in FlovaChat). Off (default):
// the `flovachat` middleware keeps the old redirects (/chat -> /, /chat/{id|name} -> Flovatar page, 301) and 404s the
// endpoints. Checked per request (config:cache is enough after flipping CHAT_ENABLED; no route:cache needed).
Route::middleware('flovachat')->group(function () {
    Route::get('chat', [\App\Http\Controllers\GptController::class, 'index'])->name('chat.index');
    Route::post('chat/history', [\App\Http\Controllers\GptController::class, 'history'])->name('chat.history')->middleware('throttle:30,1');
    Route::post('chat/send', [\App\Http\Controllers\GptController::class, 'sendMessage'])->name('chat.send')->middleware('throttle:10,1');
    Route::post('chat/tts', [\App\Http\Controllers\GptController::class, 'tts'])->name('chat.tts')->middleware('throttle:12,1');
    Route::post('chat/persona', [\App\Http\Controllers\GptController::class, 'persona'])->name('chat.persona')->middleware('throttle:10,1');
    Route::post('chat/update', [\App\Http\Controllers\GptController::class, 'update'])->name('chat.update')->middleware('throttle:10,1');
    // re-read one Flovatar on chain + sync this site's DB row (after a sealed unlock; no indexer/queue needed)
    Route::post('chat/refresh', [\App\Http\Controllers\GptController::class, 'refresh'])->name('chat.refresh')->middleware('throttle:20,1');
    Route::post('chat/voice', [\App\Http\Controllers\GptController::class, 'voicePreview'])->name('chat.voice')->middleware('throttle:10,1');
    // private testing (FLOVACHAT_ACCESS=testers): secret link -> tester cookie (404 for a wrong secret)
    Route::get('chat/tester/{secret}', [\App\Http\Controllers\GptController::class, 'tester'])->name('chat.tester')
        ->where('secret', '[A-Za-z0-9_-]{8,128}')->middleware('throttle:10,1');
    Route::get('chat/{flovatarId}', [\App\Http\Controllers\GptController::class, 'show'])->name('chat.show')
        ->where('flovatarId', '[^/]+')->middleware('throttle:60,1');
});

// Stealth/on features (App\Support\Stealth, config/stealth.php): routes exist when the feature's mode is stealth or on
// (config only, route:cache safe); the `stealth:<feature>` middleware 404s every request the feature is not visible to
// (stealth = only requests with the stealth cookie / an admin wallet session; StealthRoutes 404s anonymous ones even
// before the session starts).

// Passkey (WebAuthn / FLIP-264) sign-in: PASSKEY_MODE (legacy PASSKEY_POC_ENABLED); testnet, or mainnet only with the
// KMS sponsor configured (PasskeyPoc::networkReady(), fail closed).
if (\App\Support\Stealth::active('passkey') && \App\Services\Passkey\PasskeyPoc::networkReady()) {
    Route::middleware('stealth:passkey')->group(__DIR__.'/passkey.php');
}

// SOLANA_POINTERS (Flow host): /passkey sends sign-ups to the Solana site's account. Registered AFTER the passkey routes:
// the last route registered for the same method + URI replaces the earlier one.
if (config('solana_pointers.enabled')) {
    Route::get('passkey', \App\Http\Controllers\SolanaSignupController::class)->name('passkey.solana');
}

// Asteroid Islands (redeem TerraKit land deeds, island pages, residents): ISLANDS_MODE (off|stealth|on), and only where an
// island contract address is configured (App\Support\Islands::active(); mainnet has none yet).
if (\App\Support\Islands::active()) {
    Route::middleware('stealth:islands')->group(__DIR__.'/islands.php');
}

// FUB v1 (studio, F.U.N. builder, assistant draft tools): FUB_MODE (off|stealth|on) + FUB contract configured.
// /fub is re-registered here (overrides the 2022 route above): FubPagesController::index falls back to the old page
// for requests that can't see the feature.
if (\App\Support\Fub::active()) {
    Route::get('fub', [\App\Http\Controllers\Fub\FubPagesController::class, 'index'])->name('fub')->middleware('solana.pointer:fub');
    require __DIR__.'/fub.php';
}

// Pack Rewind (TESTNET ONLY): PACK_REWIND_MODE (off|stealth|on); Stealth::mode() forces off on any other network.
if (\App\Support\PackRewind::active()) {
    Route::middleware('stealth:rewind')->group(__DIR__.'/pack-rewind.php');
}

// Takeover layer / avatar overlay tool / hidden code page: TAKEOVER_MODE, PFP_TOOL_MODE, PUZZLE_MODE (App\Support\Takeover).
if (\App\Support\Takeover::active()) {
    require __DIR__.'/takeover.php';
}

// Private static pages from storage (App\Support\PrivatePages): PRIVATE_PAGES_MODE (off|stealth|on), path PRIVATE_PAGES_PATH.
if (\App\Support\Stealth::active('pages')) {
    require __DIR__.'/private-pages.php';
}

// Stealth gate: /__stealth/{secret} sets the signed fl_s cookie (STEALTH_SECRET in .env; ?off=1 clears it).
// Lazy feature bundles /fx/{code}.js|css (webpack chunks kept OUT of public/, served only to requests that see the feature).
Route::get('__stealth/{token}', [\App\Http\Controllers\StealthController::class, 'enter'])->where('token', '[A-Za-z0-9_\-]{1,200}');
Route::get('fx/{file}', \App\Http\Controllers\FxAssetController::class)->where('file', '[a-z]{1,8}\.(js|css)');
