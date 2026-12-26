<?php

namespace Tests\Feature;

use App\Chain\Solana\Art;
use App\Http\Controllers\RedirectController;
use App\Jobs\BaseJob;
use App\Jobs\ProcessGraffleEvents;
use App\Models\DustCollectible;
use App\Models\DustSeries;
use App\Models\DustTemplate;
use App\Models\Event;
use App\Models\FlovatarComponent;
use App\Models\FlovatarTemplate;
use App\Services\Flow\CollectibleSvgComposer;
use App\Services\Render\ItemRenderer;
use App\Support\EvmMetadata;
use App\Support\PsycheBackground;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\Process\Exception\ProcessFailedException;
use Symfony\Component\Process\Process;
use Tests\TestCase;

/**
 * Psyche background (Luca 26 Dec 2026): a Flovatar background Flobit equipped on a Psyche Likee
 * (FlovatarDustCollectible.setBackground, contract update; escrowed under the collectible id, drawn first).
 * Indexer: background in flow_metadata + SVG composed like getSvg() (layer-1 slot), Flobit "equipped_on" state,
 * nobg variant for the renderer/preview, EVM metadata trait, feature-flagged page UI.
 */
class PsycheBackgroundTest extends TestCase
{
    private const PREFIX = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 3000">';

    private const BG = '<g id="bg-298"><rect width="3000" height="3000" fill="#123"/></g>';

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'render.enabled' => false,
            'services.flow.address' => '0x2c6a4c4342aeca55',
            'services.flow.network' => 'testnet',
            'psyche_background.index' => true,
        ]);
        DB::purge();
        Cache::flush();
        Queue::fake();
        Schema::create('dust_series', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->longText('svg_prefix')->nullable();
            $t->longText('svg_suffix')->nullable();
            $t->json('layers')->nullable();
            $t->integer('flow_id')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('dust_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->unsignedInteger('layer')->nullable();
            $t->string('rarity')->nullable();
            $t->longText('svg')->nullable();
            $t->unsignedBigInteger('dust_series_id')->nullable();
            $t->integer('flow_id')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('dust_collectibles', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedInteger('mint')->nullable();
            $t->string('name')->nullable();
            $t->unsignedBigInteger('dust_series_id')->nullable();
            $t->longText('svg')->nullable();
            $t->unsignedInteger('rare_count')->default(0);
            $t->unsignedInteger('epic_count')->default(0);
            $t->unsignedInteger('legendary_count')->default(0);
            $t->double('rarity_score')->nullable();
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('flovatar_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->string('category')->nullable();
            $t->string('rarity')->nullable();
            $t->longText('svg')->nullable();
            $t->integer('flow_id')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->integer('burned')->default(0);
            $t->timestamps();
        });
        Schema::create('flovatar_components', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedInteger('flovatar_template_id')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->integer('mint')->nullable();
            $t->boolean('destroyed')->default(false);
            $t->boolean('packed')->default(false);
            $t->timestamps();
        });
        Schema::create('sale_offers', function (Blueprint $t) {
            $t->increments('id');
            $t->string('item_type')->nullable();
            $t->unsignedBigInteger('item_id')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->boolean('is_completed')->default(false);
            $t->timestamps();
        });
        Schema::create('events', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedBigInteger('block_id')->nullable();
            $t->string('transaction_id')->nullable();
            $t->string('type');
            $t->unsignedBigInteger('index')->nullable();
            $t->integer('transaction_index')->nullable();
            $t->integer('event_index')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->boolean('synced')->default(false);
            $t->boolean('graffle')->default(false);
            $t->string('source')->nullable();
            $t->dateTime('event_date')->nullable();
            $t->integer('attempts')->default(0);
            $t->timestamps();
        });
        DustSeries::create(['flow_id' => 1, 'name' => 'Psyche Likee', 'svg_prefix' => self::PREFIX, 'svg_suffix' => '</svg>',
            'layers' => ['1' => ['id' => '1'], '2' => ['id' => '2'], '3' => ['id' => '3']],
            'flow_metadata' => ['layers' => ['1' => ['name' => 'Background'], '2' => ['name' => 'Legs'], '3' => ['name' => 'Body']]]]);
        DustTemplate::create(['flow_id' => 20, 'name' => 'Pudgy Feet', 'svg' => '<g id="legs"/>', 'dust_series_id' => 1, 'rarity' => 'common']);
        DustTemplate::create(['flow_id' => 30, 'name' => 'Budgie', 'svg' => '<g id="body"/>', 'dust_series_id' => 1, 'rarity' => 'rare']);
        FlovatarTemplate::create(['flow_id' => 298, 'name' => 'Seized', 'category' => 'background', 'rarity' => 'common', 'svg' => self::BG]);
    }

    private static function layers(): array
    {
        return ['1' => null, '2' => ['type' => 'UInt64', 'value' => '20'], '3' => ['type' => 'UInt64', 'value' => '30']];
    }

    /** CLI JSON of get_collectible_light.cdc for collectible #2 (layers 2/3 set, layer 1 empty). */
    private static function lightOutput(): string
    {
        $f = fn ($n, $type, $v) => ['name' => $n, 'value' => ['type' => $type, 'value' => $v]];

        return json_encode(['type' => 'Optional', 'value' => ['type' => 'Struct', 'value' => [
            'id' => 'A.2c6a4c4342aeca55.FlovatarDustCollectible.FlovatarDustCollectibleData',
            'fields' => [
                $f('id', 'UInt64', '2'), $f('mint', 'UInt64', '2'), $f('series', 'UInt64', '1'), $f('name', 'String', ''),
                ['name' => 'svg', 'value' => ['type' => 'Optional', 'value' => null]],
                $f('combination', 'String', 'S1-L2_20-L3_30'), $f('creatorAddress', 'Address', '0x27407eda8e2bb47c'),
                ['name' => 'layers', 'value' => ['type' => 'Dictionary', 'value' => [
                    ['key' => ['type' => 'UInt32', 'value' => '2'], 'value' => ['type' => 'Optional', 'value' => ['type' => 'UInt64', 'value' => '20']]],
                    ['key' => ['type' => 'UInt32', 'value' => '3'], 'value' => ['type' => 'Optional', 'value' => ['type' => 'UInt64', 'value' => '30']]],
                ]]],
                ['name' => 'bio', 'value' => ['type' => 'Dictionary', 'value' => []]],
                ['name' => 'metadata', 'value' => ['type' => 'Dictionary', 'value' => []]],
            ],
        ]]]);
    }

    private static function backgroundOutput(?int $componentId = 72066): string
    {
        if ($componentId === null) {
            return json_encode(['type' => 'Optional', 'value' => null]);
        }
        $f = fn ($n, $type, $v) => ['name' => $n, 'value' => ['type' => $type, 'value' => $v]];

        return json_encode(['type' => 'Optional', 'value' => ['type' => 'Struct', 'value' => [
            'id' => 'A.2c6a4c4342aeca55.FlovatarDustCollectible.BackgroundData',
            'fields' => [$f('collectibleId', 'UInt64', '2'), $f('componentId', 'UInt64', (string) $componentId), $f('templateId', 'UInt64', '298'),
                $f('name', 'String', 'Seized'), $f('rarity', 'String', 'common')],
        ]]]);
    }

    /** BaseJob with every chain read stubbed: heavy getCollectible fails (light path), background as given. */
    private function job(?int $bgComponent = 72066, ?string $bgError = null): BaseJob
    {
        return new class($bgComponent, $bgError) extends BaseJob
        {
            public array $calls = [];

            public function __construct(private ?int $bgComponent, private ?string $bgError)
            {
                parent::__construct();
            }

            public function handle() {}

            protected function getCollectibleFromChain($id, $address)
            {
                return null;
            }

            protected function getCollectibleLightFromChain($id, $address)
            {
                return PsycheBackgroundTest::light();
            }

            protected function runCollectibleBackgroundScript(int $id)
            {
                $this->calls[] = 'bg:'.$id;
                if ($this->bgError !== null) {
                    $p = new Process([PHP_BINARY, '-r', 'fwrite(STDERR, '.var_export($this->bgError, true).'); exit(1);']);
                    $p->run();
                    throw new ProcessFailedException($p);
                }

                return PsycheBackgroundTest::bg($this->bgComponent);
            }

            protected function getFlovatarTemplateFromChain($id)
            {
                $this->calls[] = 'tpl:'.$id;

                return null; // falls back to flovatar_templates.svg
            }

            public function sync($id, $address)
            {
                return $this->syncCollectibleFromFlowAddress($id, $address);
            }
        };
    }

    public static function light(): string
    {
        return self::lightOutput();
    }

    public static function bg(?int $c): string
    {
        return self::backgroundOutput($c);
    }

    public function test_composer_draws_the_background_first_like_get_svg(): void
    {
        $c = new CollectibleSvgComposer;
        $plain = $c->compose(1, self::layers());
        $this->assertSame(self::PREFIX.'<g id="legs"/><g id="body"/></svg>', $plain);
        $this->assertSame(self::PREFIX.self::BG.'<g id="legs"/><g id="body"/></svg>', $c->compose(1, self::layers(), self::BG));
        // an equipped Flovatar background replaces the layer-1 slot (the contract keeps them exclusive anyway)
        $withL1 = ['1' => '20'] + self::layers();
        $this->assertStringStartsWith(self::PREFIX.self::BG.'<g id="legs"/>', $c->compose(1, $withL1, self::BG));
    }

    public function test_indexer_light_path_stores_background_and_composes_it(): void
    {
        $job = $this->job();
        $row = $job->sync(2, '0x27407eda8e2bb47c');
        $this->assertNotNull($row);
        $row = DustCollectible::whereFlowId(2)->first();
        $this->assertSame(self::PREFIX.self::BG.'<g id="legs"/><g id="body"/></svg>', $row->svg);
        $this->assertSame(['componentId' => 72066, 'templateId' => 298, 'name' => 'Seized', 'rarity' => 'common'], $row->background);
        $this->assertSame(['bg:2', 'tpl:298'], $job->calls);
        // renderer + preview: the same collectible without the background
        $this->assertSame(self::PREFIX.'<g id="legs"/><g id="body"/></svg>', $row->full_svg_no_bg);
        $src = app(ItemRenderer::class)->source('collectible', 2);
        $this->assertSame($row->svg, $src['full']);
        $this->assertSame($row->full_svg_no_bg, $src['nobg']);
        $this->get('/api/image/collectible/2/nobg')->assertOk()->assertHeader('Content-Type', 'image/svg+xml')
            ->assertSee('<g id="legs"/>', false)->assertDontSee('bg-298', false);
    }

    public function test_removing_the_background_restores_the_plain_svg_and_no_nobg_variant(): void
    {
        $this->job()->sync(2, '0x27407eda8e2bb47c');
        $this->job(null)->sync(2, '0x27407eda8e2bb47c');
        $row = DustCollectible::whereFlowId(2)->first();
        $this->assertNull($row->background);
        $this->assertSame(self::PREFIX.'<g id="legs"/><g id="body"/></svg>', $row->svg);
        $this->assertNull(app(ItemRenderer::class)->source('collectible', 2)['nobg'], 'no nobg variant = same render hash as before the feature');
    }

    public function test_contract_without_the_feature_is_detected_cached_and_keeps_the_row(): void
    {
        $this->job()->sync(2, '0x27407eda8e2bb47c'); // stored background
        Cache::flush();
        $err = "error: cannot find type in this scope: `FlovatarDustCollectible.BackgroundData`\nerror: value of type `&FlovatarDustCollectible` has no member `getBackgroundData`";
        $this->assertTrue(PsycheBackground::isUnsupportedError($err));
        $this->assertFalse(PsycheBackground::isUnsupportedError('error: computation limit exceeded'));
        $job = $this->job(72066, $err);
        $job->sync(2, '0x27407eda8e2bb47c');
        $this->assertFalse(Cache::get(PsycheBackground::cacheKey()));
        $this->assertSame(72066, DustCollectible::whereFlowId(2)->first()->background['componentId'], 'kept, not wiped');
        $job->sync(2, '0x27407eda8e2bb47c');
        $this->assertSame(['bg:2'], $job->calls, 'the unsupported answer is cached: one probe only');
    }

    public function test_index_switch_off_reads_nothing(): void
    {
        config(['psyche_background.index' => false]);
        $job = $this->job();
        $job->sync(2, '0x27407eda8e2bb47c');
        $this->assertSame([], $job->calls);
        $this->assertNull(DustCollectible::whereFlowId(2)->first()->background);
    }

    public function test_background_events_track_where_the_flobit_is_and_redirect_its_page(): void
    {
        FlovatarComponent::create(['flow_id' => 72066, 'flovatar_template_id' => 1, 'flow_address' => '0x27407eda8e2bb47c', 'flow_metadata' => ['id' => 72066], 'mint' => 5]);
        $run = function (string $type, array $meta) {
            $e = Event::create(['type' => 'A.2c6a4c4342aeca55.'.$type, 'block_id' => 1, 'transaction_id' => 't', 'event_index' => 1, 'flow_metadata' => $meta, 'source' => 'stream']);
            (new ProcessGraffleEvents($e, false))->handle();

            return $e->fresh();
        };
        $e = $run('FlovatarDustCollectible.BackgroundSet', ['id' => 2, 'componentId' => 72066, 'templateId' => 298]);
        $this->assertTrue((bool) $e->synced);
        $c = FlovatarComponent::whereFlowId(72066)->first();
        $this->assertNull($c->flow_address);
        $this->assertSame(['type' => 'collectible', 'id' => 2], $c->flow_metadata['equipped_on']);
        $this->assertSame(url('/collectibles/2'), app(RedirectController::class)->component(72066)->getTargetUrl());

        $run('FlovatarDustCollectible.BackgroundRemoved', ['id' => 2, 'componentId' => 72066, 'templateId' => 298]);
        $this->assertArrayNotHasKey('equipped_on', FlovatarComponent::whereFlowId(72066)->first()->flow_metadata->toArray());

        // swap/remove path: the Deposit back to a wallet also clears it (and sets the owner)
        $run('FlovatarDustCollectible.BackgroundSet', ['id' => 2, 'componentId' => 72066, 'templateId' => 298]);
        $run('FlovatarComponent.Deposit', ['id' => 72066, 'to' => '0x27407eda8e2bb47c']);
        $c = FlovatarComponent::whereFlowId(72066)->first();
        $this->assertSame('0x27407eda8e2bb47c', $c->flow_address);
        $this->assertArrayNotHasKey('equipped_on', $c->flow_metadata->toArray());
    }

    public function test_evm_metadata_lists_the_background(): void
    {
        $this->job()->sync(2, '0x27407eda8e2bb47c');
        $attrs = collect(EvmMetadata::collectible(2)['attributes'])->pluck('value', 'trait_type');
        $this->assertSame('Seized', $attrs['Background']);
        $this->assertSame(72066, $attrs['Background Flobit']);
        $this->assertSame('Pudgy Feet', $attrs['Legs']);
    }

    public function test_solana_likee_art_draws_the_worn_background_first(): void
    {
        config(['solana_chain.art_host' => '']);
        $attrs = ['series' => '1', 'layer_2' => '20', 'layer_3' => '30'];
        $plain = Art::composedSvg('collectible', $attrs);
        $this->assertSame(self::PREFIX.'<g id="legs"/><g id="body"/></svg>', $plain);
        $worn = Art::composedSvg('collectible', $attrs, ['background' => ['flobit_id' => '900', 'template_id' => 298]]);
        $this->assertSame(self::PREFIX.self::BG.'<g id="legs"/><g id="body"/></svg>', $worn, 'same bytes as the Flow composition');
        $this->assertSame($worn, (new CollectibleSvgComposer)->compose(1, self::layers(), self::BG));
    }

    public function test_page_ui_and_builder_line_only_when_enabled(): void
    {
        foreach ([false, true] as $on) {
            config(['psyche_background.enabled' => $on]);
            $src = file_get_contents(resource_path('views/dust-collectible.blade.php'));
            $this->assertStringContainsString('@if(\App\Support\PsycheBackground::enabled())', $src);
            $html = Blade::render(
                '@if(\\App\\Support\\PsycheBackground::enabled())<div data-psyche-bg></div>@endif'
            );
            $this->assertSame($on, str_contains($html, 'data-psyche-bg'));
        }
        $info = file_get_contents(resource_path('views/partials/builder-info.blade.php'));
        $this->assertMatchesRegularExpression('/@if\(\\\\App\\\\Support\\\\PsycheBackground::enabled\(\)\)\n\s*<li data-builder-info-fact="background">/', $info);
    }
}
