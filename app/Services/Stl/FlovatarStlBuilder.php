<?php

namespace App\Services\Stl;

use App\Models\Flovatar;
use App\Models\FlovatarStl;
use Illuminate\Contracts\Filesystem\Filesystem;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

/**
 * Builds a Flovatar's 3D-printable STL from its current loadout and uploads it to
 * {render prefix}flovatar/stl/{id}.stl (gzip-encoded, ContentType model/stl), replacing the previous file in place.
 *
 * Loadout = body, clothing, hair, eyes, nose, mouth, facialHair, eyeglasses, hat, accessory (legacy ExportStl order).
 * The background is not part of it, so a background swap never rebuilds the file.
 */
class FlovatarStlBuilder
{
    public const SLOTS = ['body', 'clothing', 'hair', 'eyes', 'nose', 'mouth', 'facialHair'];

    public const FLOBIT_SLOTS = ['eyeglassesId', 'hatId', 'accessoryId'];

    public function __construct(private StlPartLibrary $library)
    {
    }

    public function library(): StlPartLibrary
    {
        return $this->library;
    }

    /**
     * Template id => part names. Mainnet: config/stl-parts.php. Testnet: config/stl-parts-testnet.php (the rehearsal
     * contracts use other template ids). Override with stl.parts_config.
     *
     * @return array<int, string[]>
     */
    public static function partMap(): array
    {
        $name = config('stl.parts_config') ?: (config('services.flow.network') === 'mainnet' ? 'stl-parts' : 'stl-parts-testnet');

        return (array) config($name);
    }

    /** @return int[] ordered component template ids of the Flovatar's current loadout */
    public static function templateIds(array $meta): array
    {
        $comp = $meta['metadata']['components'] ?? [];
        $ids = [];
        foreach (self::SLOTS as $slot) {
            $id = (int) ($comp[$slot] ?? 0);
            if ($id > 0) {
                $ids[] = $id;
            }
        }
        foreach (self::FLOBIT_SLOTS as $slot) {
            $id = (int) ($meta[$slot] ?? 0);
            if ($id > 0) {
                $ids[] = $id;
            }
        }

        return $ids;
    }

    /**
     * What the STL of this loadout is made of.
     *
     * missing = worn templates with no 3D model (config/stl-parts.php); absent = mapped parts not in the local library.
     *
     * @return array{template_ids: int[], parts: string[], missing: int[], absent: string[], hash: string}
     */
    public function plan(array $meta): array
    {
        $map = self::partMap();
        $ids = self::templateIds($meta);
        $parts = $missing = $absent = [];
        foreach ($ids as $id) {
            if (! isset($map[$id])) {
                $missing[] = $id;

                continue;
            }
            foreach ((array) $map[$id] as $part) {
                if (in_array($part, $parts, true)) {
                    continue;
                }
                $parts[] = $part;
                if (! $this->library->has($part)) {
                    $absent[] = $part;
                }
            }
        }
        $sig = [(int) config('stl.version', 1)];
        foreach ($parts as $part) {
            $sig[] = $part.':'.($this->library->info($part)['sha256'] ?? 'absent');
        }
        $sig[] = 'missing:'.implode(',', $missing);

        return ['template_ids' => $ids, 'parts' => $parts, 'missing' => $missing, 'absent' => $absent, 'hash' => sha1(implode("\n", $sig))];
    }

    public static function key(int $flowId): string
    {
        $prefix = (string) config('render.prefix');
        if (config('services.flow.network') !== 'mainnet' && ! str_starts_with($prefix, 'testnet')) {
            throw new RuntimeException('Refusing to write a non-mainnet STL outside the testnet/ prefix (RENDER_PREFIX)');
        }

        return $prefix.str_replace('{id}', (string) $flowId, (string) config('stl.key'));
    }

    public static function url(int $flowId): string
    {
        return rtrim((string) config('render.public_url'), '/').'/'.self::key($flowId);
    }

    public function disk(): Filesystem
    {
        return Storage::disk((string) config('stl.disk'));
    }

    /**
     * Build + upload if the loadout changed since the last STL (or $force).
     *
     * status: built | unchanged | skipped (not found / no parts) | dry-run | error
     *
     * @return array{status: string, hash?: string, error?: string, missing?: int[], ms?: int, gz_bytes?: int}
     */
    public function generate(int $flowId, bool $force = false, bool $dryRun = false): array
    {
        $flovatar = Flovatar::where('flow_id', $flowId)->first();
        $meta = $flovatar?->flow_metadata?->toArray();
        if (! $meta) {
            return ['status' => 'skipped', 'error' => 'flovatar or metadata missing'];
        }
        $plan = $this->plan($meta);
        $record = FlovatarStl::where('flow_id', $flowId)->first();
        if (! $force && $record && $record->status === 'done' && $record->parts_hash === $plan['hash']) {
            return ['status' => 'unchanged', 'hash' => $plan['hash']];
        }
        if ($plan['absent']) {
            // a mapped model is not in the local library (stl:parts not run on this box): never ship a file with holes
            return $this->fail($flowId, $record, $plan, 'parts not in library: '.implode(', ', $plan['absent']));
        }
        if (! $plan['parts']) {
            return ['status' => 'skipped', 'error' => 'no 3D parts'];
        }
        if ($plan['missing'] && ! config('stl.allow_incomplete')) {
            return ['status' => 'skipped', 'error' => 'no 3D model yet for template(s) '.implode(',', $plan['missing']), 'missing' => $plan['missing']];
        }
        if ($dryRun) {
            return ['status' => 'dry-run', 'hash' => $plan['hash'], 'missing' => $plan['missing'], 'parts' => $plan['parts']];
        }
        if (config('stl.remote')) {
            // built on the agent box (StlJobs + /api/stl-jobs); the record is written when its upload is verified
            return app(StlJobs::class)->queue($flowId, $plan['hash'], $force);
        }

        $t0 = microtime(true);
        $tmpDir = rtrim((string) config('stl.tmp_path'), '/');
        if (! is_dir($tmpDir)) {
            @mkdir($tmpDir, 0775, true);
        }
        $file = $tmpDir.'/'.$flowId.'-'.substr($plan['hash'], 0, 12).'.stl.gz';
        try {
            $files = array_map(fn ($p) => $this->library->file($p), $plan['parts']);
            $res = StlCombiner::combine($files, $file, max(1, (int) config('stl.gzip_level', 6)), 'Flovatar #'.$flowId.' - flovatar.com');

            $key = self::key($flowId);
            $in = fopen($file, 'rb');
            try {
                $ok = $this->disk()->writeStream($key, $in, [
                    'ContentType' => 'model/stl',
                    'ContentEncoding' => 'gzip',
                    'CacheControl' => (string) config('stl.cache_control'),
                    'ContentDisposition' => 'attachment; filename="Flovatar-'.$flowId.'.stl"',
                    'Metadata' => ['parts-hash' => $plan['hash'], 'orig-size' => (string) $res['bytes'], 'orig-sha256' => $res['sha256']],
                ]);
            } finally {
                if (is_resource($in)) {
                    fclose($in);
                }
            }
            if ($ok === false) {
                throw new RuntimeException('upload failed');
            }
            $size = $this->disk()->size($key);
            if ($size !== $res['file_bytes']) {
                throw new RuntimeException("upload size mismatch: storage {$size}, local {$res['file_bytes']}");
            }
            $ms = (int) round((microtime(true) - $t0) * 1000);
            FlovatarStl::updateOrCreate(['flow_id' => $flowId], [
                'parts_hash' => $plan['hash'], 'template_ids' => $plan['template_ids'], 'parts' => $plan['parts'],
                'missing' => $plan['missing'] ?: null, 'source' => 'php', 'status' => 'done', 'triangles' => $res['triangles'],
                'bytes' => $res['bytes'], 'gz_bytes' => $res['file_bytes'], 'sha256' => $res['sha256'], 'build_ms' => $ms,
                'attempts' => 0, 'error' => null, 'generated_at' => now(),
            ]);

            return ['status' => 'built', 'hash' => $plan['hash'], 'missing' => $plan['missing'], 'ms' => $ms, 'gz_bytes' => $res['file_bytes'], 'triangles' => $res['triangles']];
        } catch (Throwable $e) {
            return $this->fail($flowId, $record, $plan, $e->getMessage());
        } finally {
            @unlink($file);
        }
    }

    public function fail(int $flowId, ?FlovatarStl $record, array $plan, string $error): array
    {
        if ($record) {
            // keep the last good file/record (the object on R2 is untouched); just note the error
            $record->update(['error' => mb_substr($error, 0, 1000), 'attempts' => $record->attempts + 1]);
        } else {
            FlovatarStl::create(['flow_id' => $flowId, 'status' => 'failed', 'source' => 'php', 'template_ids' => $plan['template_ids'],
                'parts' => $plan['parts'], 'missing' => $plan['missing'] ?: null, 'error' => mb_substr($error, 0, 1000), 'attempts' => 1]);
        }

        return ['status' => 'error', 'error' => $error];
    }

    /**
     * Legacy (2022-23 Docker/JSCAD) file on R2: read the triangle count from its first bytes and compare it with the
     * current loadout. Same count => same parts (every part has its own triangle count) => record it as up to date.
     *
     * @return array{exists: bool, triangles?: ?int, expected?: int, matches?: bool, size?: int}
     */
    public function probeLegacy(int $flowId, array $meta): array
    {
        $key = self::key($flowId);
        $disk = $this->disk();
        try {
            $size = $disk->size($key);
        } catch (Throwable) {
            return ['exists' => false];
        }
        $head = '';
        try {
            // ranged GET of the first 16 KB (readStream() would fail the SDK's full-object checksum validation)
            $res = $disk->getClient()->getObject([
                'Bucket' => config('filesystems.disks.'.config('stl.disk').'.bucket'), 'Key' => $key, 'Range' => 'bytes=0-16383',
            ]);
            $head = (string) $res['Body'];
        } catch (Throwable) {
        }
        $tris = StlCombiner::headerTriangles($head);
        $plan = $this->plan($meta);
        $expected = 0;
        foreach ($plan['parts'] as $p) {
            $expected += (int) ($this->library->info($p)['tris'] ?? 0);
        }

        return ['exists' => true, 'size' => $size, 'triangles' => $tris, 'expected' => $expected,
            'matches' => $tris !== null && $tris === $expected && ! $plan['missing'] && ! $plan['absent'], 'plan' => $plan];
    }
}
