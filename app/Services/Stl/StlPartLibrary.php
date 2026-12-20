<?php

namespace App\Services\Stl;

use RuntimeException;

/**
 * The converted 3D part library: {parts_path}/{category}__{name}.tri + manifest.json
 * ({"parts": {"hat/piratehat": {"tris": n, "bytes": n, "sha256": "…", "mtime": n}}}).
 * The sha256 of each part goes into a Flovatar's parts hash, so replacing a model rebuilds every STL that uses it.
 */
class StlPartLibrary
{
    private ?array $manifest = null;

    public function __construct(private ?string $path = null)
    {
        $this->path = rtrim($path ?? (string) config('stl.parts_path'), '/');
    }

    public function path(): string
    {
        return $this->path;
    }

    public static function fileName(string $part): string
    {
        if (! preg_match('#^[A-Za-z]+/[a-z0-9_\-]+$#', $part)) {
            throw new RuntimeException("invalid part name {$part}");
        }

        return str_replace('/', '__', $part).'.tri';
    }

    public function file(string $part): string
    {
        return $this->path.'/'.self::fileName($part);
    }

    /** @return array<string, array{tris: int, bytes: int, sha256: string, mtime: int}> */
    public function manifest(): array
    {
        if ($this->manifest === null) {
            $f = $this->path.'/manifest.json';
            $this->manifest = is_file($f) ? (json_decode((string) file_get_contents($f), true)['parts'] ?? []) : [];
        }

        return $this->manifest;
    }

    public function has(string $part): bool
    {
        // remote builds (stl.remote): the .tri files live on the agent box; the manifest is the source of truth here
        return isset($this->manifest()[$part]) && (config('stl.remote') || is_file($this->file($part)));
    }

    public function info(string $part): ?array
    {
        return $this->manifest()[$part] ?? null;
    }

    /**
     * Convert OBJ sources ({from}/{category}/{name}.obj) into part files (only new/changed ones unless $force),
     * then rebuild the manifest. Returns per-part results.
     *
     * @return array<string, string> part => converted|unchanged|error: …
     */
    public function import(string $from, bool $force = false, ?callable $progress = null): array
    {
        if (! is_dir($this->path) && ! mkdir($this->path, 0775, true) && ! is_dir($this->path)) {
            throw new RuntimeException("cannot create {$this->path}");
        }
        $res = [];
        foreach (glob(rtrim($from, '/').'/*/*.obj') ?: [] as $obj) {
            $part = basename(dirname($obj)).'/'.basename($obj, '.obj');
            try {
                $dst = $this->file($part);
                if (! $force && is_file($dst) && filemtime($dst) >= filemtime($obj)) {
                    $res[$part] = 'unchanged';
                } else {
                    StlCombiner::objToPart($obj, $dst);
                    $res[$part] = 'converted';
                }
            } catch (\Throwable $e) {
                $res[$part] = 'error: '.$e->getMessage();
            }
            if ($progress) {
                $progress($part, $res[$part]);
            }
        }
        $this->rebuildManifest();

        return $res;
    }

    /** Re-hash part files that changed (size/mtime) and write manifest.json. */
    public function rebuildManifest(): array
    {
        $old = $this->manifest();
        $parts = [];
        foreach (glob($this->path.'/*.tri') ?: [] as $f) {
            $part = str_replace('__', '/', basename($f, '.tri'));
            $size = filesize($f);
            $mtime = filemtime($f);
            $prev = $old[$part] ?? null;
            $parts[$part] = ($prev && $prev['bytes'] === $size && $prev['mtime'] === $mtime) ? $prev : [
                'tris' => StlCombiner::triangles($f), 'bytes' => $size, 'sha256' => hash_file('sha256', $f), 'mtime' => $mtime,
            ];
        }
        ksort($parts);
        $tmp = $this->path.'/manifest.json.tmp';
        file_put_contents($tmp, json_encode(['generated_at' => date('c'), 'parts' => $parts], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        rename($tmp, $this->path.'/manifest.json');
        $this->manifest = $parts;

        return $parts;
    }
}
