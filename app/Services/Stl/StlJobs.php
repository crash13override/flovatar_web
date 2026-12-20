<?php

namespace App\Services\Stl;

use App\Models\Flovatar;
use App\Models\FlovatarStl;
use App\Models\StlJob;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * STL builds on the agent box (stl.remote; KB notes/stl-service.md "Agent worker").
 *
 * The site keeps the logic that decides WHAT an STL is (loadout -> ordered parts -> parts hash, FlovatarStlBuilder::plan)
 * and the record of what is on R2 (flovatar_stls). The worker only concatenates the listed .tri parts behind the STL
 * header, gzips, uploads to the given key with the given metadata and reports back. complete() re-plans (a loadout that
 * changed meanwhile sends the job back to pending) and checks the object on R2 (size + parts-hash/orig-sha256 metadata)
 * before recording it, so a wrong or partial upload never becomes the recorded STL.
 */
class StlJobs
{
    public function __construct(private FlovatarStlBuilder $builder)
    {
    }

    /** Ask for a build (called from FlovatarStlBuilder::generate when stl.remote). */
    public function queue(int $flowId, string $hash, bool $force = false): array
    {
        $job = StlJob::firstOrNew(['flow_id' => $flowId]);
        if ($job->exists && $job->status === 'leased' && $job->lease_until?->isFuture() && $job->parts_hash === $hash && ! $force) {
            return ['status' => 'queued', 'hash' => $hash, 'note' => 'already being built'];
        }
        $job->fill([
            'parts_hash' => $hash,
            'force' => $force || ($job->exists && $job->force && $job->status !== 'failed'),
            'status' => 'pending',
            'available_at' => now(),
            'lease_until' => null,
            'attempts' => $job->exists && $job->status !== 'failed' ? $job->attempts : 0,
            'error' => null,
        ])->save();

        return ['status' => 'queued', 'hash' => $hash];
    }

    /** @return array<string, int> */
    public static function counts(): array
    {
        $counts = StlJob::query()->select('status', DB::raw('count(*) as n'))->groupBy('status')->pluck('n', 'status')->map(fn ($n) => (int) $n)->all();
        $counts['available'] = self::available()->count();

        return $counts;
    }

    public static function available()
    {
        return StlJob::query()->where(function ($q) {
            $q->where('status', 'pending')->where(fn ($q) => $q->whereNull('available_at')->orWhere('available_at', '<=', now()));
        })->orWhere(function ($q) {
            $q->where('status', 'leased')->where('lease_until', '<', now()); // worker died mid-build
        })->orderBy('id');
    }

    /**
     * Lease the next job that still needs a build.
     *
     * @return array{0: StlJob, 1: array}|null [job, plan]
     */
    public function claim(): ?array
    {
        for ($i = 0; $i < 50; $i++) {
            $job = DB::transaction(function () {
                $j = self::available()->lockForUpdate()->first();
                $j?->update(['status' => 'leased', 'lease_until' => now()->addSeconds((int) config('stl.lease_seconds', 900)), 'attempts' => $j->attempts + 1]);

                return $j;
            });
            if (! $job) {
                return null;
            }
            $meta = Flovatar::where('flow_id', $job->flow_id)->first()?->flow_metadata?->toArray();
            if (! $meta) {
                $job->delete();

                continue;
            }
            $plan = $this->builder->plan($meta);
            $record = FlovatarStl::where('flow_id', $job->flow_id)->first();
            if (! $job->force && $record && $record->status === 'done' && $record->parts_hash === $plan['hash']) {
                $job->delete(); // already current

                continue;
            }
            if (! $plan['parts'] || ($plan['missing'] && ! config('stl.allow_incomplete'))) {
                $job->delete();

                continue;
            }
            if ($plan['absent']) {
                $this->giveUp($job, $plan, 'parts not in the manifest: '.implode(', ', $plan['absent']));

                continue;
            }
            if ($job->attempts > (int) config('stl.max_attempts', 4)) {
                $this->giveUp($job, $plan, $job->error ?: 'too many attempts');

                continue;
            }
            $job->update(['parts_hash' => $plan['hash']]);

            return [$job, $plan];
        }

        return null;
    }

    /** What the worker needs to build + upload one STL. */
    public function payload(StlJob $job, array $plan): array
    {
        $lib = $this->builder->library();
        $parts = [];
        $tris = 0;
        foreach ($plan['parts'] as $p) {
            $info = (array) $lib->info($p);
            $parts[] = ['name' => $p, 'file' => StlPartLibrary::fileName($p), 'tris' => (int) ($info['tris'] ?? 0),
                'bytes' => (int) ($info['bytes'] ?? 0), 'sha256' => (string) ($info['sha256'] ?? '')];
            $tris += (int) ($info['tris'] ?? 0);
        }
        $key = FlovatarStlBuilder::key($job->flow_id);

        return [
            'id' => $job->id,
            'flow_id' => (int) $job->flow_id,
            'hash' => $plan['hash'],
            'attempt' => $job->attempts,
            'lease_until' => $job->lease_until?->toIso8601String(),
            'label' => 'Flovatar #'.$job->flow_id.' - flovatar.com',
            'triangles' => $tris,
            'parts' => $parts,
            'missing' => $plan['missing'],
            'gzip_level' => max(1, (int) config('stl.gzip_level', 6)),
            'storage' => [
                'bucket' => (string) config('filesystems.disks.'.config('stl.disk').'.bucket'),
                'key' => $key,
                'content_type' => 'model/stl',
                'content_encoding' => 'gzip',
                'cache_control' => (string) config('stl.cache_control'),
                'content_disposition' => 'attachment; filename="Flovatar-'.$job->flow_id.'.stl"',
                'public_url' => FlovatarStlBuilder::url($job->flow_id),
            ],
        ];
    }

    public function isLeased(StlJob $job): bool
    {
        return $job->status === 'leased';
    }

    /**
     * Record a finished upload after checking it.
     *
     * @param  array{hash: string, triangles: int, bytes: int, sha256: string, gz_bytes: int, build_ms?: ?int}  $r
     * @return array{status: string, error?: string}  done | stale | mismatch
     */
    public function complete(StlJob $job, array $r): array
    {
        $meta = Flovatar::where('flow_id', $job->flow_id)->first()?->flow_metadata?->toArray();
        $plan = $meta ? $this->builder->plan($meta) : null;
        if (! $plan || $plan['hash'] !== $r['hash'] || $job->parts_hash !== $r['hash']) {
            // the loadout changed while it was being built: build again (the uploaded file is replaced by the next build)
            $job->update(['status' => 'pending', 'available_at' => now(), 'lease_until' => null, 'parts_hash' => $plan['hash'] ?? null]);

            return ['status' => 'stale', 'error' => 'loadout changed since the claim'];
        }
        $tris = 0;
        foreach ($plan['parts'] as $p) {
            $tris += (int) ($this->builder->library()->info($p)['tris'] ?? 0);
        }
        if ((int) $r['triangles'] !== $tris || (int) $r['bytes'] !== 84 + 50 * $tris) {
            return $this->mismatch($job, "triangles/bytes {$r['triangles']}/{$r['bytes']}, expected {$tris}/".(84 + 50 * $tris));
        }
        $key = FlovatarStlBuilder::key($job->flow_id);
        try {
            $disk = $this->builder->disk();
            $size = $disk->size($key);
            if ($size !== (int) $r['gz_bytes']) {
                return $this->mismatch($job, "object size {$size} on storage, worker reported {$r['gz_bytes']}");
            }
            if (method_exists($disk, 'getClient')) {
                $head = $disk->getClient()->headObject(['Bucket' => config('filesystems.disks.'.config('stl.disk').'.bucket'), 'Key' => $key]);
                $m = array_change_key_case((array) ($head['Metadata'] ?? []));
                if (($m['parts-hash'] ?? null) !== $r['hash'] || ($m['orig-sha256'] ?? null) !== $r['sha256']
                    || (string) ($m['orig-size'] ?? '') !== (string) $r['bytes'] || ($head['ContentEncoding'] ?? null) !== 'gzip') {
                    return $this->mismatch($job, 'object metadata does not match the report');
                }
            }
        } catch (Throwable $e) {
            return $this->mismatch($job, 'storage check failed: '.$e->getMessage());
        }
        FlovatarStl::updateOrCreate(['flow_id' => $job->flow_id], [
            'parts_hash' => $plan['hash'], 'template_ids' => $plan['template_ids'], 'parts' => $plan['parts'],
            'missing' => $plan['missing'] ?: null, 'source' => 'agent', 'status' => 'done', 'triangles' => $tris,
            'bytes' => (int) $r['bytes'], 'gz_bytes' => (int) $r['gz_bytes'], 'sha256' => $r['sha256'],
            'build_ms' => isset($r['build_ms']) ? (int) $r['build_ms'] : null, 'attempts' => 0, 'error' => null, 'generated_at' => now(),
        ]);
        $job->delete();

        return ['status' => 'done'];
    }

    /** Worker-reported failure: retry with backoff (2 min x 4^n, cap 2 h) or give up after stl.max_attempts. */
    public function fail(StlJob $job, string $error, bool $retry = true): StlJob
    {
        if ($retry && $job->attempts < (int) config('stl.max_attempts', 4)) {
            $job->update(['status' => 'pending', 'lease_until' => null, 'error' => mb_substr($error, 0, 1000),
                'available_at' => now()->addSeconds(min(7200, 120 * 4 ** max(0, $job->attempts - 1)))]);

            return $job;
        }
        $meta = Flovatar::where('flow_id', $job->flow_id)->first()?->flow_metadata?->toArray();
        $this->giveUp($job, $meta ? $this->builder->plan($meta) : ['template_ids' => [], 'parts' => [], 'missing' => []], $error);

        return $job->refresh();
    }

    private function mismatch(StlJob $job, string $error): array
    {
        $this->fail($job, $error);

        return ['status' => 'mismatch', 'error' => $error];
    }

    private function giveUp(StlJob $job, array $plan, string $error): void
    {
        $job->update(['status' => 'failed', 'lease_until' => null, 'error' => mb_substr($error, 0, 1000)]);
        // same bookkeeping as a failed local build: the last good file/record stays
        $this->builder->fail($job->flow_id, FlovatarStl::where('flow_id', $job->flow_id)->first(), $plan, $error);
        info('STL agent build '.$job->flow_id.' failed: '.$error);
    }
}
