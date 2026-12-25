<?php

namespace Tests\Feature;

use App\Http\Controllers\AsteroidBuilderController;
use App\Http\Controllers\DustBuilderController;
use App\Http\Controllers\DustSeriesBuilderController;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Models\DustSeries;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * "How this builder works" box on every Flow builder (Luca 25 Dec 2026, partials/builder-info): the facts of each
 * builder's mainnet contract, a "?" button in the machine's button row that opens it.
 */
class BuilderInfoBoxTest extends TestCase
{
    private const FLOVATAR = 'How this builder works '
        .'1 Spark per Flovatar, burned when you mint. All 9,999 Sparks already exist, so get one on the Marketplace. '
        .'Common traits are free. Each Rare, Epic or Legendary trait needs one Booster of that rarity, burned too. No FLOW or ĐUST price. '
        .'One of a kind: each mix of body, hair, facial hair, eyes, nose, mouth and clothing can be minted only once. Traits have no use limit. '
        .'Flobits stay yours: hat, eyeglasses, accessory and background come from your wallet. Add, swap or remove them any time; a removed Flobit goes back to your wallet. '
        ."The face is for good: body, hair, eyes, nose, mouth and clothing can't change after minting. You can name it once, later, for 100 ĐUST (names are unique). "
        .'Got it';

    private const FLOBOT = 'How this builder works '
        .'1 Flobot Kit per Flobot, burned when you mint. No FLOW or ĐUST price. '
        .'The Kit sets the rarity: a Standard Kit allows common traits only, an Epic Kit traits up to Epic, a Legendary Kit any trait. 5 Standard Kits count as 1 Epic, 5 Epic Kits as 1 Legendary. '
        .'One of a kind: each mix of body, head, arms, legs and face can be minted only once. Traits have no use limit. '
        ."The parts are for good: body, head, arms, legs and face can't change after minting. A background Flobit can be added, swapped or removed later on the Flobot's page; a removed one goes back to your wallet. "
        .'Got it';

    private const LIKEE = 'How this builder works '
        ."Paid in ĐUST, which is burned: the price is the sum of your 5 traits' current prices. No Flovatar, Spark or Kit needed. "
        ."Prices climb with use: each time a trait is used, its price goes up 5% and never comes back down.Fixed prices: trait prices don't change with use. Starting prices: common 50, rare 250, epic 1,250, legendary 6,250 ĐUST. "
        ."Every trait is limited: common 1,000, rare 250, epic 50, legendary 10 uses. A sold-out trait can't be picked. "
        .'One of a kind: each mix of legs, body, arms, head and face can be minted only once (Check Availability tells you). '
        .'The traits are the real limit, not the 50,000 series cap: made so far, room for at most more (the traits run out first). '
        .'Traits are for good after minting. You can name it once, later, for 100 ĐUST (names are unique). '
        .'Got it';

    private const ASTEROID = 'How this builder works '
        ."Preview only: this page doesn't mint anything. There is no Asteroid contract on Flow. "
        .'Mix the parts, zoom in and save the picture with the camera button. '
        .'Signed in, you can place your own Flovatars, Flobots and Psyche Likees on the island for the picture. Nothing is moved, burned or changed. '
        .'Got it';

    private const LIKEE_NONE = 'How this builder works '
        ."Nothing to mint here yet: this ĐUST collection isn't on chain. "
        .'The Likee you can build today is Psyche Likee, paid in ĐUST: open its builder. '
        .'Got it';

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'services.flow.network' => 'testnet',
            'solana_site.hosts' => [],
            'solana_pointers.enabled' => false,
            'stealth.features.site_v2' => 'on',
        ]);
        DB::purge();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        // the Flovatar / Flobot builders' template-script version reads the template table (empty is fine)
        Schema::create('flovatar_templates', function ($b) {
            $b->increments('id');
            $b->integer('series')->nullable();
            $b->unsignedBigInteger('flow_id')->nullable();
            $b->string('flow_address')->nullable();
            $b->integer('burned')->default(0);
            $b->integer('max_mintable')->default(0);
            $b->timestamps();
        });
        // the Likee / Asteroid builders read MySQL-only data (template-script version, dust series); the box is what is checked
        $psyche = new DustSeries(['flow_id' => 1, 'name' => 'Psyche Likee', 'max_mintable' => 50000, 'minted' => 836, 'price_increase' => 0.05]);
        $this->app->bind(DustBuilderController::class, fn () => new class($psyche)
        {
            public function __construct(private $series) {}

            public function __invoke()
            {
                return view('builder-dust')->with(['templatesScript' => '/templates/data/dust.js', 'series' => collect([$this->series])]);
            }
        });
        $this->app->bind(DustSeriesBuilderController::class, fn () => new class
        {
            public function __invoke()
            {
                return view('builder-dust')->with(['templatesScript' => '/templates/data/dust2.js', 'series' => collect()]);
            }
        });
        $this->app->bind(AsteroidBuilderController::class, fn () => new class
        {
            public function __invoke()
            {
                return view('builder-asteroid')->with(['templates' => collect()]);
            }
        });
    }

    private function box(string $html, string $kind): string
    {
        $this->assertSame(1, substr_count($html, 'data-builder-info="'.$kind.'"'), $kind.': one box');
        $this->assertSame(1, preg_match('#<div class="msg-box bld-info" x-ref="box" tabindex="-1">(.*?)</ul>\s*<div class="btn-hold">(.*?)</div>#s', $html, $m), $kind);

        return trim(preg_replace('/\s+/', ' ', html_entity_decode(strip_tags($m[1].' '.$m[2]))));
    }

    private function button(string $html, string $path): void
    {
        $this->assertSame(1, substr_count($html, 'data-builder-info="open"'), $path.': one "?" button');
        // in the machine's button row, next to the builder's own buttons
        $this->assertMatchesRegularExpression('#<ul class="btns-list">(?:(?!</ul>).)*data-builder-info="open"#s', $html, $path);
        $this->assertStringContainsString('<button type="button" class="btn btn-lilac btn-icon bld-info-btn" @click.prevent.stop="$dispatch(\'builder-info-open\')" title="How this builder works" aria-label="How this builder works" data-builder-info="open"><span class="inner">?</span></button>', $html);
    }

    public function test_every_flow_builder_renders_its_box_and_button(): void
    {
        $pages = [
            '/builder' => ['flovatar', self::FLOVATAR],
            '/builder/flobot' => ['flobot', self::FLOBOT],
            '/flobot/builder' => ['flobot', self::FLOBOT],
            '/builder/dust' => ['likee', self::LIKEE],
            '/builder/dust/2' => ['likee-none', self::LIKEE_NONE],
            '/builder/asteroid' => ['asteroid', self::ASTEROID],
        ];
        foreach ($pages as $path => [$kind, $text]) {
            $html = $this->get($path)->assertOk()->getContent();
            $this->assertSame($text, $this->box($html, $kind), $path);
            $this->button($html, $path);
            // a dialog wired to the component, hidden until it opens (first visit or "?")
            $this->assertStringContainsString('<div class="modal-wrapper jshidden bld-info-modal" x-data="builderInfo(\''.$kind.'\')" x-show="open" x-cloak', $html, $path);
            $this->assertStringContainsString('@builder-info-open.window="show()"', $html, $path);
            $this->assertStringContainsString('role="dialog" aria-modal="true" aria-labelledby="bld-info-title-'.$kind.'"', $html, $path);
        }
    }

    public function test_likee_box_numbers_are_live_from_the_builder_data(): void
    {
        $html = $this->get('/builder/dust')->assertOk()->getContent();
        // first paint from the series row, then window.templates / window.series (builderInfo.likee)
        $this->assertStringContainsString('<span x-text="likee ? fmt(likee.cap) : \'50,000\'">50,000</span> series cap', $html);
        $this->assertStringContainsString('<strong x-text="likee ? fmt(likee.left) : \'\'"></strong> more', $html);
        $this->assertStringContainsString('<span x-text="likee ? likee.layer : \'\'"></span> traits run out first', $html);
        $this->assertStringContainsString('<span x-text="likee ? fmt(likee.pct) : \'5\'">5</span>%', $html);
        $this->assertStringContainsString('<a class="link" href="/builder/dust">open its builder</a>', $this->get('/builder/dust/2')->getContent());
    }
}
