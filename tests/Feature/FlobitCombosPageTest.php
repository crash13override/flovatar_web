<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Services\Headless\StaticSiteBuilder;
use App\Support\FlobitCombos;
use App\Support\Headless;
use App\Support\PublicCache;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Flobit combos page (/flobits/combos, App\Support\FlobitCombos): pieces resolved by name + slot + root id (newest copy
 * wins, like testnet's re-created templates), one card per combo with its pieces and without/with previews composed in
 * the site order, the proof command (flovatar:combos) and the links to the page.
 */
class FlobitCombosPageTest extends TestCase
{
    // trimmed copies of the real templates: the root group + the combo rules as they are written in the release
    private const SVG = [
        'mask' => '<defs><style>#anon26-mask .p{fill:#fff}</style></defs><g id="anon26-mask" stroke-linejoin="round"><path class="p" d="M1 1h9"/></g>',
        'hood' => '<defs><style>#anon26b-hood #anon26b-neon{display:none}#anon26-mask ~ #anon26b-hood #anon26b-neon{display:inline}#anon26-mask[stroke-linejoin] ~ #anon26b-hood #anon26b-rim{display:inline}.cls-3-330 ~ #anon26b-hood #anon26b-hair{clip-path:url(#anon26b-hm)}@keyframes anon26b-fl{0%{opacity:0}100%{opacity:1}}</style></defs><g id="anon26b-hood"><g id="anon26b-neon"/><g id="anon26b-rim"/><g id="anon26b-hair"/></g>',
        'transmission' => '<defs><style>#anon26a-transmission .w{stroke:#0f0}</style></defs><g id="anon26a-transmission"><path class="w" d="M0 0h3000v3000H0z"/></g>',
        'radio' => '<defs><style>#anon26i-arcs{opacity:0}#anon26a-transmission ~ #anon26i-radio #anon26i-arcs{opacity:1}#anon26a-transmission ~ #anon26i-radio #anon26i-led{fill:#52f618}</style></defs><g id="anon26i-radio"><g id="anon26i-arcs"/><circle id="anon26i-led" r="4"/></g>',
        'tinfoil' => '<defs><style>#anon26f-sparks{display:none}#anon26a-transmission ~ #anon26f-tinfoil #anon26f-sparks,#anon26i-radio ~ #anon26f-tinfoil #anon26f-sparks{display:inline}</style></defs><g id="anon26f-tinfoil"><g id="anon26f-sparks"/></g>',
        // a hood that only clips hair under it (class triggers): not a combo
        'teddy' => '<defs><style>.cls-2-290 ~ #cfa-teddy-hood-art #h,.cls-3-330 ~ #cfa-teddy-hood-art #h{clip-path:url(#cfa-hh)}</style></defs><g id="cfa-teddy-hood-art"><g id="h"/></g>',
    ];

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'headless.frontend_url' => 'https://next-testnet.flovatar.com',
            'services.flow.network' => 'testnet',
            'stealth.features.site_v2' => 'on',
            'solana_site.hosts' => [],
        ]);
        DB::purge();
        Cache::flush();
        FlobitCombos::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        Schema::create('flovatar_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->string('category')->nullable();
            $t->string('color')->nullable();
            $t->string('series')->nullable();
            $t->string('rarity')->nullable();
            $t->longText('svg')->nullable();
            $t->integer('max_mintable')->nullable();
            $t->integer('burned')->default(0);
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        // mainnet ids; plus an older testnet-style copy of the hood (other id, v1 art without the mask rules)
        $this->tpl(366, 'Anonymous Hood', 'hat', 'epic', '<g id="anon26b-hood"/>');
        $this->tpl(908, 'Anonymous Mask', 'eyeglasses', 'legendary', self::SVG['mask']);
        $this->tpl(909, 'Transmission', 'background', 'epic', self::SVG['transmission']);
        $this->tpl(910, 'Anonymous Hood', 'hat', 'epic', self::SVG['hood']);
        $this->tpl(914, 'Tinfoil Hat', 'hat', 'rare', self::SVG['tinfoil']);
        $this->tpl(917, 'Pirate Radio', 'accessory', 'rare', self::SVG['radio']);
        $this->tpl(934, 'Teddy Bear Hood', 'hat', 'rare', self::SVG['teddy']);
        $this->tpl(331, 'Karen Blonde', 'hair', 'common', '<g><path class="cls-3-330" d="M0 0"/></g>');
    }

    private function tpl(int $id, string $name, string $cat, string $rarity, string $svg): void
    {
        DB::table('flovatar_templates')->insert(['flow_id' => $id, 'name' => $name, 'category' => $cat, 'rarity' => $rarity, 'series' => '1', 'svg' => $svg]);
    }

    public function test_page_lists_every_combo_with_pieces_previews_and_the_chain_order_note(): void
    {
        $html = $this->get('/flobits/combos')->assertOk()->getContent();
        preg_match_all('#<article class="cmb-card[^"]*" id="([a-z-]+)"#', $html, $m);
        $this->assertSame(['hood-mask', 'radio-transmission', 'tinfoil-transmission', 'tinfoil-radio', 'signal-stack'], $m[1]);
        $this->assertStringContainsString('<title>Flobit Combos | Flovatar</title>', $html);
        $this->assertStringContainsString('Some of the new Flobits react to each other when a Flovatar wears them together.', $html);
        $this->assertStringContainsString('x-data="flobitCombos(window.flobitCombos)"', $html);

        preg_match('#id="hood-mask".*?</article>#s', $html, $card);
        $this->assertStringContainsString('<h2>Anonymous Hood + Anonymous Mask</h2>', $card[0]);
        $this->assertStringContainsString('href="/flobits/910"', $card[0], 'the newest Hood (mainnet id), not the old copy');
        $this->assertStringNotContainsString('/flobits/366', $html);
        $this->assertStringContainsString('href="/flobits/908"', $card[0]);
        $this->assertStringContainsString('<li class="cmb-plus" aria-hidden="true">+</li>', $card[0]);
        $this->assertStringContainsString('<span>Eyeglasses</span><span class="cmb-piece__rarity">Legendary</span>', $card[0]);
        $this->assertStringContainsString('href="/marketplace#templatecat=flobits&templateid=908"', $card[0]);
        $this->assertStringContainsString('data-combo-stage="hood-mask:without"', $card[0]);
        $this->assertStringContainsString('data-combo-stage="hood-mask:with"', $card[0]);
        $this->assertStringContainsString('Anonymous Hood alone', $card[0]);

        // only the radio + tinfoil combo needs the site order: it carries the note, no other card does
        $this->assertSame(1, substr_count($html, 'data-combo-note='));
        preg_match('#id="tinfoil-radio".*?</article>#s', $html, $tr);
        $this->assertStringContainsString('Works on flovatar.com.', $tr[0]);
        // the stack card: one preview, no "without"
        preg_match('#id="signal-stack".*?</article>#s', $html, $st);
        $this->assertStringNotContainsString(':without', $st[0]);
        $this->assertStringContainsString('href="/upgrader"', $html);
        $this->assertDoesNotMatchRegularExpression('/lang="it"/', $html);

        // payload: each SVG once (pieces + the sample core), combos with their preview keys
        preg_match('#window\.flobitCombos = (\{.*?\});\s*</script>#s', $html, $j);
        $data = json_decode($j[1], true);
        $this->assertSame(FlobitCombos::ORDER, $data['order']);
        $this->assertSame(['hood', 'mask', 'radio', 'transmission', 'tinfoil'], array_keys($data['pieces']));
        $this->assertSame(910, $data['pieces']['hood']['id']);
        $this->assertSame(['hood'], $data['combos'][0]['without']);
        $this->assertSame(['hood', 'mask'], $data['combos'][0]['pieces']);
        $this->assertSame(256, $data['sample']['id']);
        $this->assertStringContainsString('body_ground_shadwo', $data['sample']['svg']);
        $this->assertStringNotContainsString('</style>', $j[1], 'SVG markup is escaped inside the script');
    }

    public function test_a_missing_or_replaced_piece_drops_only_its_combos(): void
    {
        // the radio template lost its root id (replaced art): radio combos go, the others stay
        DB::table('flovatar_templates')->where('flow_id', 917)->update(['svg' => '<g id="something-else"/>']);
        $html = $this->get('/flobits/combos')->assertOk()->getContent();
        preg_match_all('#<article class="cmb-card[^"]*" id="([a-z-]+)"#', $html, $m);
        $this->assertSame(['hood-mask', 'tinfoil-transmission'], $m[1]);
    }

    public function test_previews_are_composed_in_the_site_order(): void
    {
        $svg = FlobitCombos::compose(['hood', 'radio', 'mask', 'transmission']);
        $this->assertStringStartsWith(config('flovatar.svgOpen'), $svg);
        $pos = fn ($id) => strpos($svg, 'id="'.$id.'"');
        // background, core, accessory, eyeglasses, hat
        $this->assertLessThan($pos('body_ground_shadwo-37'), $pos('anon26a-transmission'));
        $this->assertLessThan($pos('anon26i-radio'), $pos('body_ground_shadwo-37'));
        $this->assertLessThan($pos('anon26-mask'), $pos('anon26i-radio'));
        $this->assertLessThan($pos('anon26b-hood'), $pos('anon26-mask'));
        // every combo's triggers are drawn before the piece that reacts (sibling selectors only look back)
        $pieces = FlobitCombos::pieces();
        foreach (FlobitCombos::combos() as $c) {
            if ($c['stack']) {
                continue;
            }
            $s = FlobitCombos::compose($c['pieces']);
            foreach ($c['pieces'] as $k) {
                if ($k !== $c['reacts']) {
                    $this->assertLessThan(strpos($s, 'id="'.$pieces[$c['reacts']]['root'].'"'), strpos($s, 'id="'.$pieces[$k]['root'].'"'), $c['key']);
                }
            }
        }
    }

    public function test_proof_command_matches_the_templates_and_ignores_hair_clipping(): void
    {
        $scan = FlobitCombos::scan(900, 999);
        $this->assertSame(['910<-908', '914<-909', '914<-917', '917<-909'], $scan['pairs']);
        $this->assertSame(FlobitCombos::pagePairs(), $scan['pairs']);
        $this->assertArrayHasKey(934, $scan['classTriggers'], 'teddy hood: hair clipping, not a combo');
        $this->artisan('flovatar:combos', ['--from' => 900, '--to' => 999])->expectsOutputToContain('OK: the page shows every combo the templates have')->assertExitCode(0);

        // a new Flobit that reacts to the Transmission but is not on the page -> DIFF, exit 1
        $this->tpl(950, 'Pirate Cutlass', 'accessory', 'rare', '<defs><style>#anon26a-transmission ~ #x-cutlass #g{opacity:1}</style></defs><g id="x-cutlass"><g id="g"/></g>');
        FlobitCombos::flush();
        $this->artisan('flovatar:combos', ['--from' => 900, '--to' => 999])->expectsOutputToContain('DIFF: in the templates but not on the page: 950<-909')->assertExitCode(1);
    }

    public function test_page_is_built_and_cached_on_testnet_but_never_linked(): void
    {
        $this->assertArrayNotHasKey('/flobits/combos', StaticSiteBuilder::SHELLS, 'flagged shell: never in the sitemap');
        $this->assertSame('flobit-combos', StaticSiteBuilder::FLAGGED_SHELLS['/flobits/combos'][0]);
        $this->assertSame('flobits/combos/index.html', StaticSiteBuilder::shells()['/flobits/combos'][1]);
        $this->assertTrue(PublicCache::isPublicPage(Request::create('/flobits/combos')));
        $this->assertNotContains('flobits/combos', config('solana_site.flow_only'), 'internal: no Flow-only note pointing at flovatar.com');

        $out = sys_get_temp_dir().'/combos-test-'.uniqid();
        $this->artisan('headless:build', ['--shells' => true, '--page' => ['flobit-combos'], '--out' => $out, '--quiet-puts' => true])->assertExitCode(0);
        $html = file_get_contents($out.'/'.Headless::prefix().'flobits/combos/index.html');
        $this->assertStringContainsString('data-combo-stage="tinfoil-radio:with"', $html);

        // internal page (Luca 25 Dec): no link in the More menu
        $page = $this->get('/privacy')->assertOk()->getContent();
        $this->assertStringNotContainsString('/flobits/combos', $page);
    }

    public function test_page_is_testnet_only(): void
    {
        foreach (['mainnet', 'emulator'] as $network) {
            config(['services.flow.network' => $network]);
            $this->assertFalse(FlobitCombos::pageEnabled());
            $this->get('/flobits/combos')->assertNotFound();
            $this->assertArrayNotHasKey('/flobits/combos', StaticSiteBuilder::shells());
            $type = ['template' => ['name' => 'Anonymous Hood', 'rarity' => 'epic', 'category' => 'hat', 'series' => '1', 'max_mintable' => 50, 'burned' => 0],
                'minted' => 50, 'listings' => [], 'listed' => [], 'sales' => ['count' => 0, 'avg' => 0, 'max' => 0]];
            $html = view('flobit-type', ['templateId' => 910, 'flobitType' => $type])->render();
            $this->assertStringNotContainsString('data-combo-link', $html, $network);
        }
        config(['services.flow.network' => 'testnet']);
        $this->assertTrue(FlobitCombos::pageEnabled());
        $this->get('/flobits/combos')->assertOk();
    }

    public function test_flobit_type_pages_of_the_pieces_link_to_their_combo(): void
    {
        $type = fn (int $id, string $name) => [
            'template' => ['name' => $name, 'rarity' => 'epic', 'category' => 'hat', 'series' => '1', 'max_mintable' => 50, 'burned' => 0],
            'minted' => 50, 'listings' => [], 'listed' => [], 'sales' => ['count' => 0, 'avg' => 0, 'max' => 0],
        ];
        $html = view('flobit-type', ['templateId' => 910, 'flobitType' => $type(910, 'Anonymous Hood')])->render();
        $this->assertStringContainsString('<a href="/flobits/combos#hood-mask">Part of a combo &rarr;</a>', $html);
        $html = view('flobit-type', ['templateId' => 917, 'flobitType' => $type(917, 'Pirate Radio')])->render();
        $this->assertStringContainsString('href="/flobits/combos#radio-transmission"', $html);
        $html = view('flobit-type', ['templateId' => 934, 'flobitType' => $type(934, 'Teddy Bear Hood')])->render();
        $this->assertStringNotContainsString('data-combo-link', $html);
        $html = view('flobit-type', ['templateId' => 366, 'flobitType' => $type(366, 'Anonymous Hood')])->render();
        $this->assertStringNotContainsString('data-combo-link', $html, 'old copy of the hood: not the piece on the page');
    }
}
