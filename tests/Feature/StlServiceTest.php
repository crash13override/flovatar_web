<?php

namespace Tests\Feature;

use App\Jobs\ExportAllImages;
use App\Jobs\GenerateFlovatarStl;
use App\Models\Flovatar;
use App\Models\FlovatarStl;
use App\Services\Stl\FlovatarStlBuilder;
use App\Services\Stl\StlCombiner;
use App\Services\Stl\StlPartLibrary;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Tests\TestCase;

/** STL service (KB notes/stl-service.md): pure PHP combiner, part library, per-Flovatar build + triggers. */
class StlServiceTest extends TestCase
{
    private string $dir;

    protected function setUp(): void
    {
        parent::setUp();
        $this->dir = sys_get_temp_dir().'/stltest-'.bin2hex(random_bytes(4));
        mkdir($this->dir.'/obj/body', 0777, true);
        mkdir($this->dir.'/obj/hat', 0777, true);
        mkdir($this->dir.'/obj/accessory', 0777, true);
        // tiny OBJs: body = quad (2 tris) + triangle, hat = 1 triangle, accessory = quad
        file_put_contents($this->dir.'/obj/body/basebody.obj', "o b\nv 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\nv 0 0 1\nf 1//1 2//1 3//1 4//1\nf 1/1/1 2/1/1 5/1/1\n");
        file_put_contents($this->dir.'/obj/hat/cap.obj', "v 0 0 2\nv 1 0 2\nv 0 1 2\nf -3 -2 -1\n");
        file_put_contents($this->dir.'/obj/accessory/pan.obj', "v 0 0 0\nv 2 0 0\nv 2 2 0\nv 0 2 0\nf 1 2 3 4\n");
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'cache.default' => 'array',
            'services.flow.network' => 'testnet',
            'render.prefix' => 'testnet/',
            'render.public_url' => 'https://images.flovatar.com',
            'stl.enabled' => true,
            'stl.disk' => 'stltest',
            'stl.parts_path' => $this->dir.'/parts',
            'stl.tmp_path' => $this->dir.'/tmp',
            'stl-parts' => [10 => ['body/basebody'], 20 => ['hat/cap'], 30 => ['accessory/pan'], 121 => []],
            'stl.parts_config' => 'stl-parts',
        ]);
        DB::purge();
        Storage::fake('stltest');
        Schema::create('flovatars', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->longText('svg')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        (include base_path('database/migrations/2026_11_29_100001_create_flovatar_stls_table.php'))->up();
        (include base_path('database/migrations/2026_12_20_000001_create_stl_jobs_table.php'))->up();
    }

    protected function tearDown(): void
    {
        exec('rm -rf '.escapeshellarg($this->dir));
        parent::tearDown();
    }

    private function meta(array $over = []): array
    {
        return array_merge([
            'id' => '7', 'hatId' => null, 'accessoryId' => null, 'eyeglassesId' => null, 'backgroundId' => '500',
            'metadata' => ['components' => ['body' => '10', 'clothing' => '121', 'hair' => '0', 'eyes' => '0', 'nose' => '0', 'mouth' => '0', 'facialHair' => '0']],
        ], $over);
    }

    private function readStl(string $bytes): array
    {
        $n = unpack('V', substr($bytes, 80, 4))[1];
        $tris = [];
        for ($i = 0; $i < $n; $i++) {
            $tris[] = array_values(unpack('g12f/vattr', substr($bytes, 84 + $i * 50, 50)));
        }

        return [$n, $tris, strlen($bytes)];
    }

    public function test_obj_conversion_fan_triangulates_with_plane_normals(): void
    {
        $n = StlCombiner::objToPart($this->dir.'/obj/body/basebody.obj', $this->dir.'/b.tri');
        $this->assertSame(3, $n);
        $this->assertSame(150, filesize($this->dir.'/b.tri'));
        $out = $this->dir.'/b.stl';
        $res = StlCombiner::combine([$this->dir.'/b.tri'], $out);
        [$count, $tris, $len] = $this->readStl(file_get_contents($out));
        $this->assertSame(3, $count);
        $this->assertSame(84 + 150, $len);
        $this->assertSame(['triangles' => 3, 'bytes' => 234], array_intersect_key($res, ['triangles' => 1, 'bytes' => 1]));
        // quad 1-2-3-4 -> (1,2,3) + (1,3,4), normal +Z
        $this->assertEqualsWithDelta([0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0], array_slice($tris[0], 0, 12), 1e-6);
        $this->assertEqualsWithDelta([0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0], array_slice($tris[1], 0, 12), 1e-6);
        // triangle 1-2-5 lies in the XZ plane -> normal -Y
        $this->assertEqualsWithDelta([0, -1, 0], array_slice($tris[2], 0, 3), 1e-6);
        // negative (relative) indices
        $this->assertSame(1, StlCombiner::objToPart($this->dir.'/obj/hat/cap.obj', $this->dir.'/c.tri'));
    }

    public function test_combine_gzip_roundtrip_and_header_probe(): void
    {
        StlCombiner::objToPart($this->dir.'/obj/body/basebody.obj', $this->dir.'/b.tri');
        StlCombiner::objToPart($this->dir.'/obj/accessory/pan.obj', $this->dir.'/p.tri');
        $plain = StlCombiner::combine([$this->dir.'/b.tri', $this->dir.'/p.tri'], $this->dir.'/x.stl');
        $gz = StlCombiner::combine([$this->dir.'/b.tri', $this->dir.'/p.tri'], $this->dir.'/x.stl.gz', 6);
        $this->assertSame(5, $gz['triangles']);
        $this->assertSame($plain['sha256'], $gz['sha256']);
        $this->assertSame(file_get_contents($this->dir.'/x.stl'), gzdecode(file_get_contents($this->dir.'/x.stl.gz')));
        $this->assertSame(5, StlCombiner::headerTriangles(substr(file_get_contents($this->dir.'/x.stl.gz'), 0, 64)));
        $this->assertSame(5, StlCombiner::headerTriangles(file_get_contents($this->dir.'/x.stl')));
        $this->assertNull(StlCombiner::headerTriangles('short'));
    }

    public function test_part_library_import_and_manifest(): void
    {
        $lib = new StlPartLibrary($this->dir.'/parts');
        $res = $lib->import($this->dir.'/obj');
        $this->assertSame(['accessory/pan' => 'converted', 'body/basebody' => 'converted', 'hat/cap' => 'converted'], $res);
        $this->assertSame('unchanged', $lib->import($this->dir.'/obj')['hat/cap']);
        $m = json_decode(file_get_contents($this->dir.'/parts/manifest.json'), true)['parts'];
        $this->assertSame(3, $m['body/basebody']['tris']);
        $this->assertSame(hash_file('sha256', $this->dir.'/parts/body__basebody.tri'), $m['body/basebody']['sha256']);
        $this->expectException(RuntimeException::class);
        StlPartLibrary::fileName('../../etc/passwd');
    }

    public function test_build_upload_skip_unchanged_and_rebuild_on_flobit_change(): void
    {
        (new StlPartLibrary($this->dir.'/parts'))->import($this->dir.'/obj');
        $f = Flovatar::create(['flow_id' => 7, 'flow_metadata' => $this->meta(['hatId' => '20'])]);
        $b = app(FlovatarStlBuilder::class);

        $r = $b->generate(7);
        $this->assertSame('built', $r['status'], json_encode($r));
        $key = 'testnet/flovatar/stl/7.stl';
        Storage::disk('stltest')->assertExists($key);
        [$count] = $this->readStl(gzdecode(Storage::disk('stltest')->get($key)));
        $this->assertSame(4, $count);
        $rec = FlovatarStl::where('flow_id', 7)->first();
        $this->assertSame(['body/basebody', 'hat/cap'], $rec->parts);
        $this->assertNull($rec->missing);
        $this->assertSame('https://images.flovatar.com/testnet/flovatar/stl/7.stl', FlovatarStlBuilder::url(7));

        $this->assertSame('unchanged', $b->generate(7)['status']);
        // background swap: same parts -> unchanged
        $f->update(['flow_metadata' => $this->meta(['hatId' => '20', 'backgroundId' => '501'])]);
        $this->assertSame('unchanged', $b->generate(7)['status']);
        // accessory added -> rebuilt
        $f->update(['flow_metadata' => $this->meta(['hatId' => '20', 'accessoryId' => '30'])]);
        $r = $b->generate(7);
        $this->assertSame('built', $r['status']);
        $this->assertSame(6, $r['triangles']);
        // a worn Flobit without a 3D model: built without it, recorded as missing
        $f->update(['flow_metadata' => $this->meta(['hatId' => '99'])]);
        $r = $b->generate(7);
        $this->assertSame('built', $r['status']);
        $this->assertSame([99], FlovatarStl::where('flow_id', 7)->first()->missing);
        // the model arrives -> parts hash changes -> rebuilt
        config(['stl-parts' => [10 => ['body/basebody'], 20 => ['hat/cap'], 30 => ['accessory/pan'], 121 => [], 99 => ['hat/cap']]]);
        $this->assertSame('built', $b->generate(7)['status']);
        $this->assertNull(FlovatarStl::where('flow_id', 7)->first()->missing);
    }

    public function test_absent_library_part_fails_and_keeps_previous_file(): void
    {
        (new StlPartLibrary($this->dir.'/parts'))->import($this->dir.'/obj');
        Flovatar::create(['flow_id' => 8, 'flow_metadata' => $this->meta()]);
        $b = app(FlovatarStlBuilder::class);
        $this->assertSame('built', $b->generate(8)['status']);
        $before = Storage::disk('stltest')->get('testnet/flovatar/stl/8.stl');
        config(['stl-parts' => [10 => ['body/basebody', 'body/ghost'], 121 => []]]);
        $r = (new FlovatarStlBuilder(new StlPartLibrary($this->dir.'/parts')))->generate(8);
        $this->assertSame('error', $r['status']);
        $this->assertStringContainsString('body/ghost', $r['error']);
        $this->assertSame($before, Storage::disk('stltest')->get('testnet/flovatar/stl/8.stl'));
        $this->assertSame('done', FlovatarStl::where('flow_id', 8)->first()->status);
    }

    public function test_part_map_follows_the_network(): void
    {
        config(['stl.parts_config' => null, 'stl-parts-testnet' => [1 => ['hat/cap']]]);
        $this->assertSame([1 => ['hat/cap']], FlovatarStlBuilder::partMap());
        config(['services.flow.network' => 'mainnet']);
        $this->assertArrayHasKey(30, FlovatarStlBuilder::partMap());
        $this->assertArrayHasKey(580, require base_path('config/stl-parts.php'));
        $this->assertSame(['accessory/thefud'], (require base_path('config/stl-parts.php'))[536]);
    }

    public function test_testnet_must_use_testnet_prefix(): void
    {
        config(['render.prefix' => '']);
        $this->expectException(RuntimeException::class);
        FlovatarStlBuilder::key(1);
    }

    public function test_triggers_queue_the_stl_job_for_flovatars_only(): void
    {
        Queue::fake();
        config(['render.enabled' => false, 'flovatar.imageExportEnabled' => false]);
        (new ExportAllImages(5))->handle();
        (new ExportAllImages(6, 'flobot'))->handle();
        Queue::assertPushed(GenerateFlovatarStl::class, fn ($j) => $j->flowId === 5 && $j->queue === 'stl');
        Queue::assertPushed(GenerateFlovatarStl::class, 1);
        config(['stl.enabled' => false]);
        GenerateFlovatarStl::debounced(9);
        Queue::assertPushed(GenerateFlovatarStl::class, 1);
    }

    /** Simulates the agent-box worker: concatenate the listed parts behind the header, gzip, "upload". */
    private function agentBuild(array $job): array
    {
        $files = array_map(fn ($p) => $this->dir.'/agent-parts/'.$p['file'], $job['parts']);
        $out = $this->dir.'/agent.stl.gz';
        $res = StlCombiner::combine($files, $out, $job['gzip_level'], $job['label']);
        Storage::disk('stltest')->put($job['storage']['key'], file_get_contents($out));

        return ['hash' => $job['hash'], 'triangles' => $res['triangles'], 'bytes' => $res['bytes'], 'sha256' => $res['sha256'],
            'gz_bytes' => $res['file_bytes'], 'build_ms' => 5];
    }

    public function test_remote_builds_go_through_the_stl_job_api(): void
    {
        (new StlPartLibrary($this->dir.'/parts'))->import($this->dir.'/obj');
        // the agent box has the .tri files; the server keeps only manifest.json
        mkdir($this->dir.'/agent-parts');
        foreach (glob($this->dir.'/parts/*.tri') as $f) {
            rename($f, $this->dir.'/agent-parts/'.basename($f));
        }
        $token = str_repeat('ab', 20);
        config(['stl.remote' => true, 'render.worker_token' => $token]);
        $auth = ['Authorization' => 'Bearer '.$token];
        $f = Flovatar::create(['flow_id' => 7, 'flow_metadata' => $this->meta(['hatId' => '20'])]);
        $b = app(FlovatarStlBuilder::class);

        $this->postJson('/api/stl-jobs/claim')->assertStatus(401);
        $this->assertSame('queued', $b->generate(7)['status']);
        Storage::disk('stltest')->assertMissing('testnet/flovatar/stl/7.stl');

        $job = $this->postJson('/api/stl-jobs/claim', [], $auth)->assertOk()->json('job');
        $this->assertSame(7, $job['flow_id']);
        $this->assertSame(['body__basebody.tri', 'hat__cap.tri'], array_column($job['parts'], 'file'));
        $this->assertSame(4, $job['triangles']);
        $this->assertSame('testnet/flovatar/stl/7.stl', $job['storage']['key']);
        $this->assertNull($this->postJson('/api/stl-jobs/claim', [], $auth)->json('job')); // leased: not handed out twice

        $report = $this->agentBuild($job);
        // a wrong report is refused and retried later; the record is not written
        $this->postJson('/api/stl-jobs/'.$job['id'].'/complete', ['gz_bytes' => $report['gz_bytes'] + 1] + $report, $auth)->assertStatus(422);
        $this->assertNull(FlovatarStl::where('flow_id', 7)->first()?->parts_hash);
        $this->assertSame('pending', \App\Models\StlJob::find($job['id'])->status);
        \App\Models\StlJob::whereKey($job['id'])->update(['available_at' => now()]);
        $job = $this->postJson('/api/stl-jobs/claim', [], $auth)->json('job');

        $this->postJson('/api/stl-jobs/'.$job['id'].'/complete', $this->agentBuild($job), $auth)->assertOk()->assertJson(['status' => 'done']);
        $rec = FlovatarStl::where('flow_id', 7)->first();
        $this->assertSame(['agent', 'done', 4], [$rec->source, $rec->status, $rec->triangles]);
        $this->assertSame(0, \App\Models\StlJob::count());
        [$count] = $this->readStl(gzdecode(Storage::disk('stltest')->get('testnet/flovatar/stl/7.stl')));
        $this->assertSame(4, $count);
        $this->assertSame('unchanged', $b->generate(7)['status']);

        // loadout changes while the worker builds -> 409 stale, back to pending, next claim gets the new parts
        $f->update(['flow_metadata' => $this->meta(['hatId' => '20', 'accessoryId' => '30'])]);
        $this->assertSame('queued', $b->generate(7)['status']);
        $job = $this->postJson('/api/stl-jobs/claim', [], $auth)->json('job');
        $f->update(['flow_metadata' => $this->meta(['accessoryId' => '30'])]);
        $this->postJson('/api/stl-jobs/'.$job['id'].'/complete', $this->agentBuild($job), $auth)->assertStatus(409);
        $job = $this->postJson('/api/stl-jobs/claim', [], $auth)->json('job');
        $this->assertSame(['body__basebody.tri', 'accessory__pan.tri'], array_column($job['parts'], 'file'));
        $this->postJson('/api/stl-jobs/'.$job['id'].'/complete', $this->agentBuild($job), $auth)->assertOk();
        $this->assertSame(['body/basebody', 'accessory/pan'], FlovatarStl::where('flow_id', 7)->first()->parts);

        // worker failures: retried with backoff, then given up (previous good record kept)
        $this->assertSame('queued', $b->generate(7, true)['status']);
        for ($i = 0; $i < 4; $i++) {
            \App\Models\StlJob::query()->update(['available_at' => now()]);
            $job = $this->postJson('/api/stl-jobs/claim', [], $auth)->json('job');
            $this->postJson('/api/stl-jobs/'.$job['id'].'/fail', ['error' => 'boom'], $auth)->assertOk();
        }
        $this->assertSame('failed', \App\Models\StlJob::first()->status);
        $rec = FlovatarStl::where('flow_id', 7)->first();
        $this->assertSame(['done', 'boom'], [$rec->status, $rec->error]);
        $this->assertSame(['failed' => 1, 'available' => 0], $this->getJson('/api/stl-jobs', $auth)->json('counts'));
    }
}
