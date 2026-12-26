<?php

namespace App\Services\Headless;

use App\Models\DustCollectible;
use App\Models\Flobot;
use App\Models\Flovatar;
use App\Support\Headless;
use Illuminate\Contracts\Http\Kernel as HttpKernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

/**
 * Builds the static headless site from the app's own Blade views (Laravel = static site generator):
 *  - shells: home, marketplace, showroom(s), transactions, builders, info pages, collection shell, 404
 *  - items: one page per Flovatar / Flobot / DUST collectible (snapshot + live chain refresh in the browser)
 *    and one Flobit TYPE page per template with minted Flobits (/flobits/{templateFlowId})
 *  - assets: public/ (css/js from the Mix build of THIS deploy, images, fonts)
 *  - sitemap.xml
 * Pages are rendered by sending an internal GET through the HTTP kernel (same controllers, middleware and
 * views as the live site) inside a Headless context, then written to the `headless.disk` under
 * Headless::prefix() (testnet: testnet/site/...). Unchanged objects (same md5/ETag) are not re-uploaded.
 */
class StaticSiteBuilder
{
    /** Shell pages: request path => [page id, object key (relative to the site prefix), shell?] */
    public const SHELLS = [
        '/' => ['home', 'index.html'],
        '/marketplace' => ['marketplace', 'marketplace/index.html'],
        '/showroom' => ['showroom', 'showroom/index.html'],
        '/showroom/flobot' => ['showroom-flobot', 'showroom/flobot/index.html'],
        '/showroom/dust-collectible' => ['showroom-collectible', 'showroom/dust-collectible/index.html'],
        '/transactions' => ['transactions', 'transactions/index.html'],
        '/explore' => ['explore', 'explore/index.html'],
        '/story' => ['story', 'story/index.html'],
        '/privacy' => ['privacy', 'privacy/index.html'],
        '/dust' => ['dust', 'dust/index.html'],
        '/upgrader' => ['upgrader', 'upgrader/index.html'],
        '/builder' => ['builder', 'builder/index.html'],
        '/builder/flobot' => ['builder-flobot', 'builder/flobot/index.html'],
        '/builder/dust' => ['builder-dust', 'builder/dust/index.html'],
        // shells whose address comes from the URL at runtime (Worker: /collection/* -> this object)
        '/collection/0x0000000000000000' => ['collection', '_shells/collection.html', true],
        '/__headless_404' => ['404', '404.html'],
    ];

    /**
     * Shells that exist only while their feature flag is on (never in the sitemap: hidden pages).
     * path => [page id, object key, shell?, enabled() callable]
     */
    public const FLAGGED_SHELLS = [
        // Flobit combos: internal page, testnet only (Luca 25 Dec)
        '/flobits/combos' => ['flobit-combos', 'flobits/combos/index.html', false, [\App\Support\FlobitCombos::class, 'pageEnabled']],
    ];

    /**
     * Old URLs that Laravel 301s (routes/web.php) but the Worker serves from R2 (not in its PROXY list): a tiny redirect
     * page at the old object key (canonical + meta refresh + location.replace keeping ?query and #hash, e.g. a builder
     * #combination). Built with the shells, never in the sitemap. path => [page id, object key, target path]
     */
    public const REDIRECTS = [
        '/flobot/builder' => ['redirect-flobot-builder', 'flobot/builder/index.html', '/builder/flobot'],
    ];

    /** HTML of a static redirect page to $target (a site path). */
    public static function redirectPage(string $target): string
    {
        $abs = rtrim((string) config('headless.frontend_url'), '/').$target;
        $e = fn (string $v) => htmlspecialchars($v, ENT_QUOTES);

        return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Moved to '.$e($target).'</title>'
            .'<meta name="robots" content="noindex"><link rel="canonical" href="'.$e($abs).'">'
            .'<meta http-equiv="refresh" content="0; url='.$e($target).'">'
            .'<script>location.replace('.json_encode($target, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES).' + location.search + location.hash);</script>'
            .'</head><body><p>This page moved: <a href="'.$e($target).'">'.$e($abs).'</a></p></body></html>';
    }

    /** SHELLS + the FLAGGED_SHELLS whose flag is on in this environment (prod: flags off → not built). */
    public static function shells(): array
    {
        $shells = self::SHELLS;
        foreach (self::FLAGGED_SHELLS as $path => $def) {
            if (call_user_func($def[3])) {
                $shells[$path] = [$def[0], $def[1], $def[2]];
            }
        }
        foreach (self::configuredShells() as $path => $def) {
            if ($def[3]) {
                $shells[$path] = [$def[0], $def[1], $def[2]];
            }
        }

        return $shells;
    }

    /**
     * Flagged shells whose path comes from config (App\Support\Takeover: tool page, hidden code page). Never in the
     * sitemap. path => [page id, object key, shell?, enabled now?]. A path whose config is missing is not listed.
     */
    public static function configuredShells(): array
    {
        $out = [];
        $tool = \App\Support\Takeover::toolPath();
        $out['/'.$tool] = ['takeover-tool', $tool.'/index.html', false, \App\Support\Takeover::toolEnabled()];
        if ($code = \App\Support\Takeover::puzzleCode()) {
            $out['/'.$tool.'/'.$code] = ['takeover-puzzle', $tool.'/'.$code.'/index.html', false, \App\Support\Takeover::puzzleEnabled()];
        }

        return $out;
    }

    public const ITEM_TYPES = ['flovatar' => Flovatar::class, 'flobot' => Flobot::class, 'collectible' => DustCollectible::class];

    /** Pseudo item type for Flobit TYPE pages /flobits/{templateFlowId} (one per template with minted Flobits). */
    public const TYPE_PAGE = 'flobit-type';

    private ?array $etags = null;

    private array $sizes = [];

    public array $stats = ['uploaded' => 0, 'unchanged' => 0, 'failed' => 0, 'bytes' => 0];

    /** @var callable|null */
    public $log = null;

    public function __construct(private ?string $outDir = null, private bool $force = false, private bool $dryRun = false)
    {
    }

    public static function itemKey(string $type, int $id): string
    {
        return $type === self::TYPE_PAGE ? 'flobits/'.$id.'/index.html' : ItemSnapshot::SEGMENTS[$type].'/'.$id.'/index.html';
    }

    // ---------------------------------------------------------------- rendering

    /** Render one path through the HTTP kernel inside a Headless context. */
    public function render(string $path, array $context): array
    {
        $front = parse_url((string) config('headless.frontend_url'));
        $server = ['HTTP_HOST' => $front['host'] ?? 'localhost', 'HTTPS' => ($front['scheme'] ?? 'https') === 'https' ? 'on' : 'off',
            'HTTP_USER_AGENT' => 'flovatar-headless-build', 'REMOTE_ADDR' => '127.0.0.1'];
        $request = Request::create($path, 'GET', [], [], [], $server);
        $kernel = app(HttpKernel::class);
        Headless::begin($context + ['path' => $path]);
        // Livewire (admin panel) auto-injects its assets + a data-csrf token into HTML responses once a panel page forced
        // it in this process (static flags survive in queue workers / test runs): never into static pages.
        $injectAssets = config('livewire.inject_assets');
        config(['livewire.inject_assets' => false]);
        if (class_exists(\Livewire\Features\SupportAutoInjectedAssets\SupportAutoInjectedAssets::class)) {
            \Livewire\Features\SupportAutoInjectedAssets\SupportAutoInjectedAssets::$forceAssetInjection = false;
            \Livewire\Features\SupportAutoInjectedAssets\SupportAutoInjectedAssets::$hasRenderedAComponentThisRequest = false;
        }
        try {
            app()->instance('request', $request);
            $response = $kernel->handle($request);
            $kernel->terminate($request, $response);
        } finally {
            Headless::end();
            config(['livewire.inject_assets' => $injectAssets]);
        }
        $status = $response->getStatusCode();
        $html = (string) $response->getContent();
        if ($status >= 500 || ($status !== 200 && ($context['page'] ?? '') !== '404')) {
            throw new RuntimeException("render {$path}: HTTP {$status}");
        }
        if (preg_match('/data-csrf=|livewire[^"\']*\.js/i', $html)) {
            throw new RuntimeException("render {$path}: HTML contains Livewire assets / a CSRF token");
        }

        return ['status' => $status, 'html' => $html];
    }

    public function buildShells(?array $only = null): void
    {
        foreach (self::shells() as $path => $def) {
            [$page, $key] = $def;
            if ($only && ! in_array($page, $only, true)) {
                continue;
            }
            $this->guard("shell {$page}", function () use ($path, $page, $key, $def) {
                $r = $this->render($path, ['page' => $page, 'shell' => (bool) ($def[2] ?? false), 'canonical' => $page === 'collection' ? '/collection' : $path]);
                $this->put($key, $r['html'], 'text/html; charset=utf-8', (string) config('headless.html_cache_control'));
            });
        }
        foreach (self::REDIRECTS as $path => [$page, $key, $target]) {
            if ($only && ! in_array($page, $only, true)) {
                continue;
            }
            $this->guard("redirect {$path}", fn () => $this->put($key, self::redirectPage($target), 'text/html; charset=utf-8', (string) config('headless.html_cache_control')));
        }
        // flag switched off: remove the page object left by an earlier build (no-op when it never existed)
        foreach (self::FLAGGED_SHELLS as $path => $def) {
            if (($only && ! in_array($def[0], $only, true)) || call_user_func($def[3])) {
                continue;
            }
            $this->guard("shell {$def[0]} (off)", fn () => $this->delete($def[1]));
        }
        foreach (self::configuredShells() as $def) {
            if (($only && ! in_array($def[0], $only, true)) || $def[3]) {
                continue;
            }
            $this->guard("shell {$def[0]} (off)", fn () => $this->delete($def[1]));
        }
    }

    /** Build (or rebuild) one item page. Returns 'uploaded' | 'unchanged' | 'missing'. */
    public function buildItem(string $type, int $id): string
    {
        $snapshot = ItemSnapshot::build($type, $id);
        if (! $snapshot || ! $snapshot['owner']) {
            $this->delete(self::itemKey($type, $id));

            return 'missing';
        }
        $path = '/'.ItemSnapshot::SEGMENTS[$type].'/'.$id.'/'.$snapshot['owner'];
        $r = $this->render($path, [
            'page' => $type,
            'canonical' => '/'.ItemSnapshot::SEGMENTS[$type].'/'.$id,
            'item' => ['type' => $type, 'id' => $id, 'owner' => $snapshot['owner'], 'snapshot' => $snapshot],
        ]);

        return $this->put(self::itemKey($type, $id), $r['html'], 'text/html; charset=utf-8', (string) config('headless.html_cache_control'));
    }

    /** Build (or rebuild) one Flobit TYPE page. Returns 'uploaded' | 'unchanged' | 'missing'. */
    public function buildFlobitType(int $flowId): string
    {
        $data = ItemSnapshot::flobitType($flowId, 0);
        if (! $data || $data['minted'] < 1) {
            $this->delete(self::itemKey(self::TYPE_PAGE, $flowId));

            return 'missing';
        }
        $r = $this->render('/flobits/'.$flowId, ['page' => self::TYPE_PAGE, 'canonical' => '/flobits/'.$flowId]);

        return $this->put(self::itemKey(self::TYPE_PAGE, $flowId), $r['html'], 'text/html; charset=utf-8', (string) config('headless.html_cache_control'));
    }

    public function buildFlobitTypes(?array $ids = null, ?int $limit = null): void
    {
        $all = ItemSnapshot::flobitTypeIds();
        $list = $ids ? array_values(array_intersect($all, $ids)) : $all;
        foreach (array_slice($list, 0, $limit ?: null) as $id) {
            $this->guard("flobit type #{$id}", fn () => $this->buildFlobitType((int) $id));
        }
    }

    public function buildItems(?string $onlyType = null, ?array $ids = null, ?int $limit = null): void
    {
        if (! $onlyType || $onlyType === self::TYPE_PAGE) {
            $this->buildFlobitTypes($ids, $limit);
            if ($onlyType) {
                return;
            }
        }
        foreach (self::ITEM_TYPES as $type => $class) {
            if ($onlyType && $onlyType !== $type) {
                continue;
            }
            $query = $class::query()->whereNotNull('flow_id')->whereNotNull('flow_address')->orderBy('flow_id');
            if ($ids) {
                $query->whereIn('flow_id', $ids);
            }
            if ($limit) {
                $query->limit($limit);
            }
            foreach ($query->pluck('flow_id') as $id) {
                $this->guard("{$type} #{$id}", fn () => $this->buildItem($type, (int) $id));
            }
        }
    }

    // ---------------------------------------------------------------- assets + sitemap

    /** Bundle first (js/css/manifest/fonts, small), so pages never reference a bundle that isn't uploaded yet. */
    public const PRIORITY_ASSET_DIRS = ['js', 'css', 'fonts', 'mix-manifest.json'];

    /** $scope: 'all' | 'bundle' (js/css/fonts) | 'rest' (everything else, e.g. images) */
    public function syncAssets(string $scope = 'all'): void
    {
        $public = public_path();
        $exclude = (array) config('headless.asset_exclude');
        $it = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($public, \FilesystemIterator::SKIP_DOTS | \FilesystemIterator::FOLLOW_SYMLINKS));
        foreach ($it as $file) {
            /** @var \SplFileInfo $file */
            if (! $file->isFile()) {
                continue;
            }
            $rel = ltrim(str_replace('\\', '/', substr($file->getPathname(), strlen($public))), '/');
            $top = explode('/', $rel)[0];
            if (in_array($top, $exclude, true) || in_array($rel, $exclude, true) || str_starts_with(basename($rel), '.')
                || array_filter($exclude, fn ($x) => str_ends_with($x, '/') && str_starts_with($rel, $x))) {
                continue;
            }
            $priority = in_array($top, self::PRIORITY_ASSET_DIRS, true);
            if (($scope === 'bundle' && ! $priority) || ($scope === 'rest' && $priority)) {
                continue;
            }
            $this->guard("asset {$rel}", fn () => $this->putFile($rel, $file->getPathname()));
        }
    }

    /**
     * Keep every deployed bundle version: js/app.js@{id}, css/app.css@{id} (ids from mix-manifest.json). The Worker serves
     * /js/app.js?id=X from the matching copy, so a page built before a deploy keeps the bundle it was built with
     * (immutable caching stays correct) and new pages get the new one.
     */
    public function syncVersionedBundle(): void
    {
        $manifest = public_path('mix-manifest.json');
        if (! is_file($manifest)) {
            return;
        }
        foreach ((array) json_decode((string) file_get_contents($manifest), true) as $asset => $versioned) {
            if (! preg_match('/[?&]id=([a-f0-9]+)/', (string) $versioned, $m)) {
                continue;
            }
            $rel = ltrim($asset, '/');
            $file = public_path($rel);
            if (! is_file($file)) {
                continue;
            }
            $key = $rel.'@'.$m[1];
            $this->guard("bundle {$key}", function () use ($key, $file, $rel) {
                if ($this->outDir || $this->currentEtag($this->fullKey($key)) !== md5_file($file)) {
                    $this->put($key, (string) file_get_contents($file), self::mime($rel), (string) config('headless.versioned_asset_cache_control'));
                } else {
                    $this->stats['unchanged']++;
                }
            });
        }
    }

    public function buildSitemap(): void
    {
        $urls = [];
        foreach (self::SHELLS as $path => $def) {
            if (($def[2] ?? false) || $def[0] === '404') {
                continue;
            }
            $urls[] = Headless::frontendUrl($path);
        }
        foreach (self::ITEM_TYPES as $type => $class) {
            foreach ($class::query()->whereNotNull('flow_id')->whereNotNull('flow_address')->orderBy('flow_id')->pluck('flow_id') as $id) {
                $urls[] = Headless::frontendUrl(ItemSnapshot::SEGMENTS[$type].'/'.$id);
            }
        }
        foreach (ItemSnapshot::flobitTypeIds() as $id) {
            $urls[] = Headless::frontendUrl('flobits/'.$id);
        }
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n".'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
        foreach ($urls as $u) {
            $xml .= '  <url><loc>'.htmlspecialchars($u, ENT_XML1).'</loc></url>'."\n";
        }
        $xml .= '</urlset>'."\n";
        $this->put('sitemap.xml', $xml, 'application/xml; charset=utf-8', 'public, max-age=3600');
    }

    // ---------------------------------------------------------------- storage

    private function disk()
    {
        return Storage::disk((string) config('headless.disk'));
    }

    private function fullKey(string $key): string
    {
        return Headless::prefix().ltrim($key, '/');
    }

    /** ETags of every object under the prefix (one paginated listing per run; only for bulk builds). */
    public function loadEtags(): void
    {
        if ($this->outDir || $this->etags !== null) {
            return;
        }
        $this->etags = [];
        $client = $this->disk()->getClient();
        $bucket = (string) config('filesystems.disks.'.config('headless.disk').'.bucket');
        $token = null;
        do {
            $res = $client->listObjectsV2(array_filter(['Bucket' => $bucket, 'Prefix' => Headless::prefix(), 'ContinuationToken' => $token]));
            foreach ($res['Contents'] ?? [] as $o) {
                $this->etags[$o['Key']] = trim((string) $o['ETag'], '"');
                $this->sizes[$o['Key']] = (int) ($o['Size'] ?? -1);
            }
            $token = ! empty($res['IsTruncated']) ? $res['NextContinuationToken'] : null;
        } while ($token);
    }

    private function currentEtag(string $full): ?string
    {
        if ($this->etags !== null) {
            return $this->etags[$full] ?? null;
        }
        try {
            $client = $this->disk()->getClient();
            $bucket = (string) config('filesystems.disks.'.config('headless.disk').'.bucket');
            $head = $client->headObject(['Bucket' => $bucket, 'Key' => $full]);

            return trim((string) $head['ETag'], '"');
        } catch (Throwable $e) {
            return null;
        }
    }

    public function put(string $key, string $body, string $type, string $cacheControl): string
    {
        $full = $this->fullKey($key);
        if ($this->outDir) {
            $path = rtrim($this->outDir, '/').'/'.$full;
            @mkdir(dirname($path), 0775, true);
            if (! $this->force && is_file($path) && md5_file($path) === md5($body)) {
                $this->stats['unchanged']++;

                return 'unchanged';
            }
            file_put_contents($path, $body);
        } else {
            if (! $this->force && $this->currentEtag($full) === md5($body)) {
                $this->stats['unchanged']++;

                return 'unchanged';
            }
            if (! $this->dryRun) {
                $this->disk()->put($full, $body, ['ContentType' => $type, 'CacheControl' => $cacheControl]);
            }
        }
        $this->stats['uploaded']++;
        $this->stats['bytes'] += strlen($body);
        $this->say("put {$full} (".strlen($body).' B)');

        return 'uploaded';
    }

    private function putFile(string $rel, string $path): string
    {
        $full = $this->fullKey($rel);
        $md5 = md5_file($path);
        if ($this->outDir) {
            $dest = rtrim($this->outDir, '/').'/'.$full;
            if (! $this->force && is_file($dest) && md5_file($dest) === $md5) {
                $this->stats['unchanged']++;

                return 'unchanged';
            }
            @mkdir(dirname($dest), 0775, true);
            copy($path, $dest);
        } else {
            $etag = $this->currentEtag($full);
            $multipartSame = $etag !== null && str_contains($etag, '-') && ($this->sizes[$full] ?? -1) === filesize($path);
            if (! $this->force && ($etag === $md5 || $multipartSame)) {
                $this->stats['unchanged']++;

                return 'unchanged';
            }
            if (! $this->dryRun) {
                $opts = ['ContentType' => self::mime($rel), 'CacheControl' => (string) config('headless.asset_cache_control')];
                if (filesize($path) < 64 * 1048576) {
                    $this->disk()->put($full, file_get_contents($path), $opts); // single PUT: ETag = md5 (skip check works)
                } else {
                    $stream = fopen($path, 'rb');
                    try {
                        $this->disk()->writeStream($full, $stream, $opts);
                    } finally {
                        is_resource($stream) && fclose($stream);
                    }
                }
            }
        }
        $this->stats['uploaded']++;
        $this->stats['bytes'] += filesize($path);
        $this->say("put {$full}");

        return 'uploaded';
    }

    public function delete(string $key): void
    {
        $full = $this->fullKey($key);
        if ($this->outDir) {
            @unlink(rtrim($this->outDir, '/').'/'.$full);

            return;
        }
        if (! $this->dryRun && $this->currentEtag($full) !== null) {
            $this->disk()->delete($full);
            $this->say("delete {$full}");
        }
    }

    public static function mime(string $path): string
    {
        $ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));

        return [
            'html' => 'text/html; charset=utf-8', 'css' => 'text/css; charset=utf-8', 'js' => 'application/javascript; charset=utf-8',
            'json' => 'application/json', 'xml' => 'application/xml', 'svg' => 'image/svg+xml', 'png' => 'image/png', 'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg', 'gif' => 'image/gif', 'webp' => 'image/webp', 'avif' => 'image/avif', 'ico' => 'image/x-icon', 'woff' => 'font/woff',
            'woff2' => 'font/woff2', 'ttf' => 'font/ttf', 'otf' => 'font/otf', 'eot' => 'application/vnd.ms-fontobject', 'mp4' => 'video/mp4',
            'webm' => 'video/webm', 'mp3' => 'audio/mpeg', 'wav' => 'audio/wav', 'pdf' => 'application/pdf', 'txt' => 'text/plain; charset=utf-8',
            'webmanifest' => 'application/manifest+json', 'glb' => 'model/gltf-binary', 'gltf' => 'model/gltf+json', 'map' => 'application/json',
        ][$ext] ?? 'application/octet-stream';
    }

    private function guard(string $what, callable $fn): void
    {
        try {
            $fn();
        } catch (Throwable $e) {
            $this->stats['failed']++;
            $this->say("FAILED {$what}: ".mb_substr($e->getMessage(), 0, 300), true);
        }
    }

    private function say(string $msg, bool $error = false): void
    {
        if ($this->log) {
            ($this->log)($msg, $error);
        }
    }
}
