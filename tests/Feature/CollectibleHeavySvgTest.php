<?php

namespace Tests\Feature;

use App\Jobs\CollectibleResync;
use App\Jobs\ProcessGraffleEvents;
use App\Models\DustCollectible;
use App\Models\DustSeries;
use App\Models\DustTemplate;
use App\Models\Event;
use App\Services\Flow\CollectibleSvgComposer;
use App\Services\Render\ItemRenderer;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Tests\TestCase;

/**
 * Psyche Likee #822 / #825 (22 Dec 2026) never reached dust_collectibles: FlovatarDustCollectible.getCollectible
 * builds the SVG on chain and exceeded the access-node script limit (115,546 / 103,521 of 100,000 computation).
 * The indexer now falls back to get_collectible_light.cdc (same data, svg = nil) and composes the SVG off-chain.
 *
 * Fixture tests/Fixtures/dust-collectibles-svg.json.gz = read-only mainnet data of 22 Dec 2026: series 1 and all
 * 154 templates (on-chain values), every indexed collectible's layers + sha256 of its on-chain SVG (802 read live
 * with getCollectible that day, 22 heavy ones as written by the indexer earlier), raw light-script CLI outputs, and
 * the getCollectible svg sha256 of #822/#825 from a mainnet fork with --script-compute-limit 1000000.
 */
class CollectibleHeavySvgTest extends TestCase
{
    private static ?array $fx = null;

    private static function fx(): array
    {
        return self::$fx ??= json_decode(gzdecode(file_get_contents(base_path('tests/Fixtures/dust-collectibles-svg.json.gz'))), true);
    }

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'render.enabled' => false,
            'services.flow.address' => '0x921ea449dffec68a',
        ]);
        DB::purge();
        Queue::fake();
        Schema::create('dust_series', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->text('description')->nullable();
            $t->longText('svg_prefix')->nullable();
            $t->longText('svg_suffix')->nullable();
            $t->double('price_increase')->nullable();
            $t->json('layers')->nullable();
            $t->json('colors')->nullable();
            $t->integer('max_mintable')->nullable();
            $t->integer('minted')->nullable();
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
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
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('sale_offers', function (Blueprint $t) {
            $t->increments('id');
            $t->string('item_type')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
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
        $s = self::fx()['series']['1'];
        DustSeries::create(['flow_id' => 1, 'name' => 'Psyche Likee', 'svg_prefix' => $s['svgPrefix'], 'svg_suffix' => $s['svgSuffix'],
            'layers' => collect($s['layers'])->mapWithKeys(fn ($k) => [(string) $k => ['id' => (string) $k]])->all()]);
        foreach (self::fx()['templates'] as $id => $svg) {
            DustTemplate::create(['flow_id' => (int) $id, 'svg' => $svg, 'dust_series_id' => 1, 'rarity' => in_array((int) $id, [10, 63], true) ? 'epic' : 'common']);
        }
    }

    /** BaseJob reading chain data from the fixture: get_collectible.cdc fails like on mainnet for heavy ids. */
    private function resyncJob(array $heavyFails = [822, 825], ?array $chainTemplates = null): CollectibleResync
    {
        $fx = self::fx();

        return new class($fx, $heavyFails, $chainTemplates) extends CollectibleResync
        {
            public array $calls = [];

            public function __construct(private array $fx, private array $heavyFails, private ?array $chainTemplates)
            {
                parent::__construct();
            }

            protected function getCollectibleFromChain($id, $address)
            {
                $this->calls[] = "heavy:$id";

                return null; // ProcessFailedException (computation limit) is caught and logged in BaseJob => null
            }

            protected function getCollectibleLightFromChain($id, $address)
            {
                $this->calls[] = "light:$id";
                $l = $this->fx['light'][(string) $id] ?? null;

                return $l && strtolower($l['address']) === strtolower($address) ? $l['output'] : '{"value":null,"type":"Optional"}';
            }

            protected function getCollectibleTemplateFromChain($id)
            {
                $this->calls[] = "template:$id";
                $svg = $this->chainTemplates[(string) $id] ?? null;

                return $svg === null ? null : json_encode(['type' => 'Optional', 'value' => ['type' => 'Struct', 'value' => [
                    'id' => 'A.921ea449dffec68a.FlovatarDustCollectibleTemplate.CollectibleTemplateData',
                    'fields' => [['name' => 'id', 'value' => ['type' => 'UInt64', 'value' => (string) $id]], ['name' => 'svg', 'value' => ['type' => 'String', 'value' => $svg]]],
                ]]]);
            }

            public function sync($id, $address)
            {
                return $this->syncCollectibleFromFlowAddress($id, $address);
            }
        };
    }

    public function test_offchain_composition_matches_the_onchain_svg_of_every_indexed_collectible(): void
    {
        $composer = new CollectibleSvgComposer;
        $live = $indexed = 0;
        foreach (self::fx()['collectibles'] as $c) {
            $svg = $composer->compose(1, $c['layers']);
            $this->assertSame($c['sha256'], hash('sha256', $svg), "collectible #{$c['id']}");
            $this->assertSame($c['bytes'], strlen($svg));
            $c['source'] === 'chain-live' ? $live++ : $indexed++;
        }
        // 802 compared with getCollectible read live on mainnet, 22 heavy ones (over the limit today) with the indexed copy
        $this->assertSame([802, 22], [$live, $indexed]);
        // every series/template read came from dust_series/dust_templates (cached per composer), none from chain
        $this->assertSame(0, $composer->sources['chain']);
        $this->assertGreaterThan(100, $composer->sources['db']);
    }

    public function test_823_full_bytes_identical(): void
    {
        $svg = (new CollectibleSvgComposer)->compose(1, $this->layersOf(823));
        $this->assertSame(self::fx()['svg_823'], $svg);
        $this->assertSame(33716, strlen($svg));
    }

    public function test_light_script_output_plus_composition_equals_onchain_svg_for_live_samples(): void
    {
        $job = $this->resyncJob();
        $byId = collect(self::fx()['collectibles'])->keyBy('id');
        $n = 0;
        foreach (self::fx()['light'] as $id => $l) {
            if (in_array((int) $id, [822, 825], true)) {
                continue;
            }
            $svg = $job->offChainSvg((int) $id, $l['address']);
            $this->assertSame($byId[(int) $id]['sha256'], hash('sha256', $svg), "collectible #$id");
            $this->assertSame('chain-live', $byId[(int) $id]['source']);
            $n++;
        }
        $this->assertSame(13, $n); // 823, 824, 826 + 10 random older ones
    }

    public function test_indexer_creates_822_from_light_script_when_get_collectible_hits_the_limit(): void
    {
        $job = $this->resyncJob();
        $c = $job->sync(822, '0x337bf11954a327d1');

        $this->assertNotNull($c);
        $this->assertSame(['heavy:822', 'light:822'], $job->calls);
        $row = DustCollectible::whereFlowId(822)->first();
        // == the svg FlovatarDustCollectible.getCollectible returns on a mainnet fork with a raised script limit
        $this->assertSame(self::fx()['heavy_expected']['822']['fork_onchain_sha256'], hash('sha256', $row->svg));
        $this->assertSame(300599, strlen($row->svg));
        $this->assertSame(822, (int) $row->mint);
        $this->assertSame(1, (int) $row->dust_series_id);
        $this->assertSame($row->svg, $row->flow_metadata['svg']);
        $this->assertSame('S1-L2_10-L3_63-L4_90-L5_108-L6_134', $row->flow_metadata['combination']);
        $this->assertSame(['epic' => 2], ['epic' => (int) $row->epic_count]); // templates 10 + 63 marked epic above
    }

    public function test_created_event_for_825_is_synced_by_the_indexer(): void
    {
        $fx = self::fx();
        $e = Event::create(['type' => 'A.921ea449dffec68a.FlovatarDustCollectible.Created', 'block_id' => 175219976, 'transaction_id' => 'tx825',
            'event_index' => 1, 'flow_metadata' => ['id' => 825, 'mint' => 825, 'series' => 1, 'address' => '0x337bf11954a327d1'], 'source' => 'stream']);
        $job = new class($e, false, $fx) extends ProcessGraffleEvents
        {
            public function __construct($event, $isGraffle, private array $fx)
            {
                parent::__construct($event, $isGraffle);
            }

            protected function getCollectibleFromChain($id, $address)
            {
                return null;
            }

            protected function getCollectibleLightFromChain($id, $address)
            {
                return $this->fx['light'][(string) $id]['output'];
            }

            protected function updateCollectibleTemplatesBurnCount($newCollectible) {}
        };
        $job->handle();

        $row = DustCollectible::whereFlowId(825)->first();
        $this->assertNotNull($row);
        $this->assertSame($fx['heavy_expected']['825']['fork_onchain_sha256'], hash('sha256', $row->svg));
        $this->assertSame('0x337bf11954a327d1', $row->flow_address);
        $this->assertTrue((bool) $e->fresh()->synced);
    }

    public function test_missing_template_row_is_read_from_chain_and_gives_the_same_bytes(): void
    {
        DustTemplate::whereFlowId(10)->delete();
        $job = $this->resyncJob(chainTemplates: ['10' => self::fx()['templates']['10']]);
        $job->sync(822, '0x337bf11954a327d1');

        $this->assertContains('template:10', $job->calls);
        $this->assertSame(self::fx()['heavy_expected']['822']['sha256'], hash('sha256', DustCollectible::whereFlowId(822)->value('svg')));
    }

    public function test_unknown_template_writes_nothing(): void
    {
        DustTemplate::whereFlowId(108)->delete();
        $this->assertNull($this->resyncJob()->sync(822, '0x337bf11954a327d1'));
        $this->assertSame(0, DustCollectible::count());
    }

    public function test_composer_mirrors_contract_panics(): void
    {
        $composer = new CollectibleSvgComposer;
        $this->assertSame(self::fx()['series']['1']['svgPrefix'].self::fx()['series']['1']['svgSuffix'], $composer->compose(1, ['7' => null, '1' => ['type' => 'UInt64', 'value' => null]]));
        $this->expectException(RuntimeException::class);
        $composer->compose(1, ['9' => 10]);
    }

    public function test_resync_command_dry_run_then_write_touches_only_the_given_rows(): void
    {
        $byId = collect(self::fx()['collectibles'])->keyBy('id');
        foreach ([823, 824, 826] as $id) {
            DustCollectible::create(['flow_id' => $id, 'mint' => $id, 'dust_series_id' => 1, 'flow_address' => '0x337bf11954a327d1',
                'svg' => (new CollectibleSvgComposer)->compose(1, $byId[$id]['layers'])]);
        }
        DB::table('dust_collectibles')->update(['updated_at' => '2026-12-01 00:00:00']); // an in-place touch would change it
        $rows = fn () => DB::table('dust_collectibles')->whereIn('flow_id', [823, 824, 826])->orderBy('flow_id')->get()->map(fn ($r) => (array) $r)->all();
        $before = $rows();
        // 822/825 have no row: the holder comes from the indexed Deposit events
        foreach ([822, 825] as $i => $id) {
            Event::create(['type' => 'A.921ea449dffec68a.FlovatarDustCollectible.Deposit', 'block_id' => 175177516 + $i, 'transaction_id' => "tx$id",
                'event_index' => 2, 'flow_metadata' => ['id' => $id, 'to' => '0x337bf11954a327d1'], 'source' => 'stream']);
        }
        $this->app->instance(CollectibleResync::class, $this->resyncJob());

        $this->artisan('collectibles:resync', ['ids' => ['822', '825']])
            ->expectsOutputToContain('DRY-RUN')
            ->expectsOutputToContain('#822: missing from dust_collectibles | holder 0x337bf11954a327d1 (events.Deposit) | path light+offchain-svg | svg 300599 bytes sha256 '.self::fx()['heavy_expected']['822']['sha256'])
            ->assertSuccessful();
        $this->assertSame(3, DustCollectible::count());

        $this->artisan('collectibles:resync', ['ids' => ['822', '825'], '--write' => true])
            ->expectsOutputToContain('#825: missing from dust_collectibles')
            ->expectsOutputToContain('WRITTEN')
            ->assertSuccessful();
        $this->assertSame([822, 823, 824, 825, 826], DustCollectible::orderBy('flow_id')->pluck('flow_id')->map(fn ($v) => (int) $v)->all());
        $this->assertSame($before, $rows()); // other rows byte-for-byte untouched (incl. updated_at)
        foreach ([822, 825] as $id) {
            $row = DustCollectible::whereFlowId($id)->first();
            $this->assertSame(self::fx()['heavy_expected'][(string) $id]['sha256'], hash('sha256', $row->svg));
            $this->assertSame('0x337bf11954a327d1', $row->flow_address);
        }
        Queue::assertNothingPushed(); // no --render

        // second run: up to date, nothing to change
        $this->artisan('collectibles:resync', ['ids' => ['822']])->expectsOutputToContain('#822: up to date')->assertSuccessful();
    }

    public function test_resync_range_with_thumbnails_uploads_display_svgs_and_writes_only_missing_rows(): void
    {
        Storage::fake('r2');
        config(['render.disk' => 'r2', 'render.prefix' => '', 'services.flow.network' => 'mainnet']);
        $byId = collect(self::fx()['collectibles'])->keyBy('id');
        foreach ([823, 824, 826] as $id) {
            DustCollectible::create(['flow_id' => $id, 'mint' => $id, 'dust_series_id' => 1, 'flow_address' => '0x337bf11954a327d1',
                'svg' => (new CollectibleSvgComposer)->compose(1, $byId[$id]['layers'])]);
        }
        DB::table('dust_collectibles')->update(['updated_at' => '2026-12-01 00:00:00']);
        $this->app->instance(CollectibleResync::class, $this->resyncJob());

        $this->artisan('collectibles:resync', ['ids' => ['822-826'], '--write' => true, '--thumbnail-svg' => true, '--address' => '0x337bf11954a327d1'])
            ->expectsOutputToContain('#823: up to date')
            ->expectsOutputToContain('uploaded thumbnail collectible/svg/825.svg')
            ->assertSuccessful();

        $this->assertSame(3, DB::table('dust_collectibles')->where('updated_at', '2026-12-01 00:00:00')->count());
        foreach ([822, 823, 824, 825, 826] as $id) {
            Storage::disk('r2')->assertExists("collectible/svg/$id.svg");
            $this->assertSame(DustCollectible::whereFlowId($id)->value('svg'), Storage::disk('r2')->get("collectible/svg/$id.svg"));
        }
        $this->assertSame(self::fx()['heavy_expected']['822']['fork_onchain_sha256'], hash('sha256', Storage::disk('r2')->get('collectible/svg/822.svg')));
    }

    public function test_display_thumbnail_refuses_prod_keys_off_mainnet(): void
    {
        Storage::fake('r2');
        config(['render.disk' => 'r2', 'render.prefix' => '', 'services.flow.network' => 'testnet']);
        $this->expectException(RuntimeException::class);
        ItemRenderer::putDisplayThumbnail('collectible', 822, '<svg/>');
    }

    public function test_resync_command_fails_cleanly_when_not_held(): void
    {
        $this->app->instance(CollectibleResync::class, $this->resyncJob());
        $this->artisan('collectibles:resync', ['ids' => ['822'], '--address' => '0x0000000000000001'])
            ->expectsOutputToContain('#822: not held on chain by 0x0000000000000001')
            ->assertFailed();
        $this->artisan('collectibles:resync', ['ids' => ['999']])
            ->expectsOutputToContain('#999: no holder address known')
            ->assertFailed();
        $this->assertSame(0, DustCollectible::count());
    }

    /** @return array<string, int> */
    private function layersOf(int $id): array
    {
        return collect(self::fx()['collectibles'])->firstWhere('id', $id)['layers'];
    }
}
