<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StlJob;
use App\Services\Stl\StlJobs;
use Illuminate\Http\Request;

/**
 * Job API for the STL worker on the agent box (stl.remote). Same auth and transport rules as the render worker API
 * (bearer RENDER_WORKER_TOKEN via AuthenticateRenderWorker, stateless 'api' group, never cached).
 *
 *   GET  /api/stl-jobs                  counts
 *   POST /api/stl-jobs/claim            lease the next build -> ordered parts (file, tris, bytes, sha256), R2 key + headers
 *   POST /api/stl-jobs/{job}/complete   {hash, triangles, bytes, sha256, gz_bytes, build_ms}
 *   POST /api/stl-jobs/{job}/fail       {error, retry}
 */
class StlJobController extends Controller
{
    public function __construct(private StlJobs $jobs)
    {
    }

    public function index()
    {
        return response()->json(['enabled' => (bool) config('stl.enabled'), 'remote' => (bool) config('stl.remote'), 'counts' => StlJobs::counts()]);
    }

    public function claim()
    {
        if (! config('stl.enabled') || ! config('stl.remote')) {
            return response()->json(['job' => null, 'note' => 'remote STL builds are off on this site']);
        }
        $claimed = $this->jobs->claim();
        if (! $claimed) {
            return response()->json(['job' => null]);
        }
        [$job, $plan] = $claimed;

        return response()->json(['job' => $this->jobs->payload($job, $plan)]);
    }

    public function complete(Request $request, StlJob $job)
    {
        if (! $this->jobs->isLeased($job)) {
            return response()->json(['status' => 'error', 'error' => 'job not leased (status '.$job->status.')'], 409);
        }
        $data = $request->validate([
            'hash' => 'required|string|regex:/^[0-9a-f]{40}$/',
            'triangles' => 'required|integer|min:1',
            'bytes' => 'required|integer|min:84',
            'sha256' => 'required|string|regex:/^[0-9a-f]{64}$/',
            'gz_bytes' => 'required|integer|min:1',
            'build_ms' => 'nullable|integer|min:0',
        ]);
        $res = $this->jobs->complete($job, $data);
        if ($res['status'] === 'done') {
            info('STL worker: Flovatar '.$job->flow_id.' built on the agent box '.$data['hash'].' ('.($data['build_ms'] ?? '?').' ms, '.$data['gz_bytes'].' B gz)');
        }

        return response()->json($res, match ($res['status']) { 'done' => 200, 'stale' => 409, default => 422 });
    }

    public function fail(Request $request, StlJob $job)
    {
        $data = $request->validate(['error' => 'required|string|max:4000', 'retry' => 'nullable|boolean']);
        if (! $this->jobs->isLeased($job)) {
            return response()->json(['status' => 'ignored'], 409);
        }
        $job = $this->jobs->fail($job, $data['error'], $data['retry'] ?? true);

        return response()->json(['status' => $job->status, 'available_at' => $job->available_at?->toIso8601String()]);
    }
}
