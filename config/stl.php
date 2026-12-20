<?php

/*
| 3D-printable STL per Flovatar (KB notes/stl-service.md).
| Pure PHP, no Docker/Node: the 3D parts (OBJ sculpts, 3D/HighPoly in the flovatar-docs bucket) are converted ONCE into
| raw binary-STL triangle records (`stl:parts`); a Flovatar's STL is then those part files concatenated behind an STL
| header (App\Services\Stl\StlCombiner), gzip-encoded and uploaded to {render prefix}flovatar/stl/{id}.stl
| (public: https://images.flovatar.com/flovatar/stl/{id}.stl, same key/encoding as the legacy files).
| Generated for EVERY Flovatar (Luca 2026-11-29) on mint and whenever an equipped Flobit changes (backgrounds excluded:
| the parts hash ignores them), so the file is ready the moment the 3D unlock is bought.
*/
return [
    'enabled' => (bool) env('STL_ENABLED', false),

    // converted part files ({category}__{name}.tri) + manifest.json; ~5.8 GB, outside the web root
    'parts_path' => env('STL_PARTS_PATH', storage_path('app/stl-parts')),
    // scratch for the file being built (≈ 90 MB gzip per Flovatar)
    'tmp_path' => env('STL_TMP_PATH', storage_path('app/stl-tmp')),

    'queue' => env('STL_QUEUE', 'stl'),
    'debounce_seconds' => (int) env('STL_DEBOUNCE', 30),

    // upload target: the render disk/prefix (testnet => testnet/)
    'disk' => env('STL_DISK', env('RENDER_DISK', 'r2')),
    'key' => 'flovatar/stl/{id}.stl',
    'gzip_level' => (int) env('STL_GZIP_LEVEL', 6),
    'cache_control' => 'public, max-age=300',

    // Generate even when a worn Flobit has no 3D model yet (it is simply left out and recorded in `missing`;
    // the file is rebuilt by `stl:generate --stale` once the model exists).
    'allow_incomplete' => (bool) env('STL_ALLOW_INCOMPLETE', true),

    // Template map config file; default: 'stl-parts' on mainnet, 'stl-parts-testnet' elsewhere (other template ids).
    'parts_config' => env('STL_PARTS_CONFIG'),

    // true = this box does not build: builds become `stl_jobs` rows that the agent-box worker claims over the
    // render worker API (/api/stl-jobs, bearer RENDER_WORKER_TOKEN), builds from its own copy of the part library and
    // uploads to R2; the server verifies the object before recording it. The server then needs only manifest.json in
    // STL_PARTS_PATH (part sha256s for the parts hash), not the 7 GB of .tri files.
    'remote' => (bool) env('STL_REMOTE', false),
    'lease_seconds' => (int) env('STL_LEASE_SECONDS', 900),
    'max_attempts' => (int) env('STL_MAX_ATTEMPTS', 4),

    // Bump to rebuild every STL (changes every parts hash).
    'version' => 1,
];
