<?php

namespace App\Services\Render;

use App\Models\DustCollectible;
use App\Models\Flobot;
use App\Models\Flovatar;
use App\Models\FlovatarTemplate;
use App\Models\RenderedImage;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

/**
 * Renders one item to static images and uploads them to R2:
 *   {prefix}{type}/r/{flow_id}/{hash}/full.png | full.jpg | nobg.png | thumb.jpg | og.jpg   (+ latest.json one level up)
 * hash = content hash of the composed source SVG(s) + renderer version, so keys are immutable
 * (Cache-Control: 1 year, immutable) and a changed item simply gets a new folder. Reserved for later:
 * anim.gif / anim.mp4 in the same folder (animated exports need a browser; not done here).
 *
 * Flovatars are composed in SITE layer order (Flovatar::full_svg: background, body, accessory,
 * eyeglasses, hat) - never the contract getSvg() order - so Flobit combos (`#A ~ #B`) fire.
 * Animations are frozen in their "settled" state (finite CSS animations at the end, e.g. combo
 * fade-ins visible; infinite ones and SMIL at their first frame).
 */
class ItemRenderer
{
    public const TYPES = ['flovatar', 'flobot', 'collectible', 'template'];

    /** Render types in use: TYPES + 'island' while Asteroid Islands are active (ISLANDS_MODE stealth|on). */
    public static function types(): array
    {
        return \App\Support\Islands::active() ? array_merge(self::TYPES, ['island']) : self::TYPES;
    }

    public array $timings = [];

    /** Browser-job priority for new renders: null = event path (new item 90 / changed 80); backfills set a low one. */
    public ?int $browserJobPriority = null;

    public function __construct(private SvgFlattener $flattener, private Rasterizer $rasterizer)
    {
    }

    /** @return array{full: string, nobg: ?string}|null composed SVG(s) exactly as the site shows them */
    public function source(string $type, int $flowId): ?array
    {
        if ($type === 'island') {
            $island = \App\Support\Islands::active() ? \App\Models\Island::where('flow_id', $flowId)->first() : null;
            if (! $island || ! $island->layers) {
                return null;
            }
            // resvg can't run resident CSS combos: residents are pre-flattened (IslandScene::full($island, true))
            $scene = app(\App\Services\Islands\IslandScene::class);

            return [
                'full' => $scene->full($island, true),
                // islands with a sky layer are a full opaque frame: nobg.png = the same scene without the sky, the
                // cut-out the WebGL belt floats in space (App\Services\Islands\IslandBelt). No sky -> full.png is it.
                'nobg' => isset(((array) $island->layers)['sky']) ? $scene->full($island, true, ['sky']) : null,
            ];
        }
        $model = match ($type) {
            'flovatar' => Flovatar::where('flow_id', $flowId)->first(),
            'flobot' => Flobot::where('flow_id', $flowId)->first(),
            'collectible' => DustCollectible::where('flow_id', $flowId)->first(),
            'template' => FlovatarTemplate::where('flow_id', $flowId)->first(),
            default => throw new RuntimeException('unknown type '.$type),
        };
        if (! $model) {
            return null;
        }
        $full = (string) $model->full_svg;
        if (trim($full) === '') {
            return null;
        }
        $nobg = in_array($type, ['flovatar', 'flobot', 'collectible'], true) ? (string) $model->full_svg_no_bg : null; // collectible: only differs with a Psyche background

        return ['full' => $full, 'nobg' => ($nobg !== null && trim($nobg) !== '' && $nobg !== $full) ? $nobg : null];
    }

    /** Eloquent query over all items of a render type. */
    public static function query(string $type): \Illuminate\Database\Eloquent\Builder
    {
        return match ($type) {
            'flovatar' => Flovatar::query(),
            'flobot' => Flobot::query(),
            'collectible' => DustCollectible::query(),
            'template' => FlovatarTemplate::query(),
            'island' => \App\Models\Island::query(),
            default => throw new RuntimeException('unknown type '.$type),
        };
    }

    /** CSS @keyframes or SMIL in the composed SVG: a static render shows one frozen frame. */
    public static function isAnimated(string $svg): bool
    {
        return (bool) preg_match('/@(-webkit-)?keyframes|<animate|<set\b/i', $svg);
    }

    public static function hash(string $type, array $src): string
    {
        return substr(sha1(config('render.version').'|'.$type.'|'.$src['full'].'|'.($src['nobg'] ?? '')), 0, 12);
    }

    public static function basePath(string $type, int $flowId): string
    {
        $prefix = (string) config('render.prefix');
        if (config('services.flow.network') !== 'mainnet' && ! str_starts_with($prefix, 'testnet')) {
            throw new RuntimeException('Refusing to render a non-mainnet item outside the testnet/ prefix (RENDER_PREFIX)');
        }

        return $prefix.$type.'/r/'.$flowId;
    }

    /**
     * Stable Display-view thumbnail of a DUST collectible: FlovatarDustCollectible.resolveView(Display) points at
     * https://images.flovatar.com/collectible/svg/{id}.svg (= dust_collectibles.svg, written by the legacy image
     * export, which is off since the relaunch: ids 798+ had no object and wallets showed a broken image).
     *
     * @return string|null the key written, null for other types
     */
    public static function putDisplayThumbnail(string $type, int $flowId, string $svg): ?string
    {
        if ($type !== 'collectible' || trim($svg) === '') {
            return null;
        }
        $prefix = (string) config('render.prefix');
        if (config('services.flow.network') !== 'mainnet' && ! str_starts_with($prefix, 'testnet')) {
            throw new RuntimeException('Refusing to write a non-mainnet thumbnail outside the testnet/ prefix (RENDER_PREFIX)');
        }
        $key = $prefix.'collectible/svg/'.$flowId.'.svg';
        Storage::disk(config('render.disk'))->put($key, $svg, ['ContentType' => 'image/svg+xml', 'CacheControl' => 'public, max-age=300']);

        return $key;
    }

    /**
     * @return array{status: string, hash?: string, bytes?: int, ms?: int, error?: string}
     *   status: rendered | unchanged | missing | dry-run | error
     */
    public function render(string $type, int $flowId, bool $force = false, bool $dryRun = false): array
    {
        $t0 = microtime(true);
        $this->timings = [];
        $src = $this->source($type, $flowId);
        if (! $src) {
            return ['status' => 'missing'];
        }
        $hash = self::hash($type, $src);
        $record = RenderedImage::where('item_type', $type)->where('flow_id', $flowId)->first();
        if ($record && $record->hash === $hash && $record->source === 'browser' && $record->rendered_at && ! $dryRun) {
            // a browser (Chromium) render of this exact item state outranks the server render: never overwrite it
            return ['status' => 'unchanged', 'hash' => $hash];
        }
        if (! $force && $record && $record->hash === $hash && ! $record->error) {
            return ['status' => 'unchanged', 'hash' => $hash];
        }
        $base = self::basePath($type, $flowId);

        try {
            $files = $this->build($type, $src);
            if ($dryRun) {
                return ['status' => 'dry-run', 'hash' => $hash, 'bytes' => array_sum(array_map(fn ($f) => strlen($f[0]), $files)),
                    'ms' => (int) round((microtime(true) - $t0) * 1000), 'files' => $files];
            }
            $disk = Storage::disk(config('render.disk'));
            $cache = (string) config('render.cache_control');
            $t = microtime(true);
            foreach ($files as $name => [$bytes, $mime]) {
                $disk->put($base.'/'.$hash.'/'.$name, $bytes, ['ContentType' => $mime, 'CacheControl' => $cache]);
            }
            $variants = array_keys($files);
            $disk->put($base.'/latest.json', json_encode([
                'type' => $type, 'flow_id' => $flowId, 'hash' => $hash, 'variants' => $variants,
                'base' => config('render.public_url').'/'.$base.'/'.$hash.'/', 'rendered_at' => now()->toIso8601String(),
            ], JSON_UNESCAPED_SLASHES), ['ContentType' => 'application/json', 'CacheControl' => 'public, max-age=60']);
            if ($type === 'island' && isset($files['full.png'])) {
                // stable thumbnail URL for the contract's Display view (settings thumbnailURL …/island/png/{id}.png)
                $disk->put((string) config('render.prefix').'island/png/'.$flowId.'.png', $files['full.png'][0],
                    ['ContentType' => 'image/png', 'CacheControl' => 'public, max-age=300']);
            }
            self::putDisplayThumbnail($type, $flowId, $src['full']);
            $this->timings['upload'] = (int) round((microtime(true) - $t) * 1000);

            $bytes = array_sum(array_map(fn ($f) => strlen($f[0]), $files));
            $ms = (int) round((microtime(true) - $t0) * 1000);
            RenderedImage::updateOrCreate(['item_type' => $type, 'flow_id' => $flowId], [
                'hash' => $hash, 'path' => $base.'/'.$hash, 'source' => 'server', 'animated' => self::isAnimated($src['full']),
                'variants' => $variants, 'bytes' => $bytes, 'render_ms' => $ms,
                'warnings' => count($this->flattener->warnings), 'error' => null, 'rendered_at' => now(),
            ]);

            if (! $record || $record->hash !== $hash) {
                // new item state (mint / update): queue the browser render (PNG/JPG/GIF/MP4) on the agent box
                if ($this->browserJobPriority !== null) {
                    // backfill / safety net (render:images): low priority, animated items first
                    RenderJobs::enqueue($type, $flowId, max($this->browserJobPriority, self::isAnimated($src['full']) ? RenderJobs::P_ANIMATED : RenderJobs::P_REST), 'backfill');
                } else {
                    RenderJobs::enqueue($type, $flowId, $record ? RenderJobs::P_CHANGED : RenderJobs::P_NEW, $record ? 'changed' : 'new');
                }
            }

            return ['status' => 'rendered', 'hash' => $hash, 'bytes' => $bytes, 'ms' => $ms];
        } catch (Throwable $e) {
            if (! $dryRun) {
                RenderedImage::updateOrCreate(['item_type' => $type, 'flow_id' => $flowId], [
                    'hash' => $record->hash ?? $hash, 'path' => $record->path ?? $base.'/'.$hash, 'variants' => $record->variants ?? [],
                    'error' => mb_substr($e->getMessage(), 0, 1000), 'attempts' => ($record->attempts ?? 0) + 1,
                ]);
            }

            return ['status' => 'error', 'error' => $e->getMessage()];
        }
    }

    /** @return array<string, array{0: string, 1: string}> variant => [bytes, mime] */
    public function build(string $type, array $src): array
    {
        $size = (int) config('render.size', 1000);
        $files = [];

        $t = microtime(true);
        $flat = $this->flattener->flatten($src['full']);
        $warnings = $this->flattener->warnings;
        $flatNobg = $src['nobg'] !== null ? $this->flattener->flatten($src['nobg']) : null;
        $this->flattener->warnings = array_merge($warnings, $this->flattener->warnings);
        $this->timings['flatten'] = (int) round((microtime(true) - $t) * 1000);

        $t = microtime(true);
        // islands are portrait (3025.27 × 4033.12): keep the scene's aspect ratio; every other item is square
        $height = $type === 'island' ? self::heightFor($src['full'], $size) : $size;
        $png = $this->rasterizer->png($flat, $size, $height);
        $files['full.png'] = [$png, 'image/png'];
        if ($flatNobg !== null) {
            $files['nobg.png'] = [$this->rasterizer->png($flatNobg, $size, $type === 'island' ? $height : $size), 'image/png'];
        }
        $this->timings['resvg'] = (int) round((microtime(true) - $t) * 1000);

        $t = microtime(true);
        $gd = $this->gd($png);
        $files['full.jpg'] = [$this->jpeg($gd, $size), 'image/jpeg'];
        $files['thumb.jpg'] = [$this->jpeg($gd, (int) config('render.thumb', 400)), 'image/jpeg'];
        $files['og.jpg'] = [$this->og($gd), 'image/jpeg'];
        $this->timings['jpeg'] = (int) round((microtime(true) - $t) * 1000);

        return $files;
    }

    /** Output height for a width, from the root viewBox aspect ratio (square when unknown). */
    public static function heightFor(string $svg, int $width): int
    {
        if (preg_match('/<svg\b[^>]*\bviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/i', $svg, $m) && (float) $m[1] > 0) {
            return max(1, (int) round($width * (float) $m[2] / (float) $m[1]));
        }

        return $width;
    }

    /** PNG -> JPEG on white (transparent items), resized to $size wide (aspect kept). GD: ~10x cheaper than Imagick here. */
    public function jpeg(\GdImage $src, int $size): string
    {
        $h = imagesx($src) === imagesy($src) ? $size : max(1, (int) round($size * imagesy($src) / imagesx($src)));
        $out = $this->canvas($size, $h);
        imagecopyresampled($out, $src, 0, 0, 0, 0, $size, $h, imagesx($src), imagesy($src));

        return $this->toJpeg($out);
    }

    /** 1200x630 share card: the square render centred on a blurred, zoomed copy of itself (or white if transparent). */
    public function og(\GdImage $src): string
    {
        [$w, $h] = config('render.og', [1200, 630]);
        $sw = imagesx($src);
        $opaque = ((imagecolorat($src, 2, 2) >> 24) & 0x7F) === 0 && ((imagecolorat($src, $sw - 3, 2) >> 24) & 0x7F) === 0;
        $out = $this->canvas($w, $h);
        if ($opaque) {
            // backdrop: blur a 1/8-size copy (cheap), then scale it up 8x bilinearly - smooth, no banding
            $mw = (int) ($w / 8);
            $mh = (int) ($h / 8);
            $mid = imagecreatetruecolor($mw, $mh);
            imagecopyresampled($mid, $src, 0, 0, 0, (int) (($sw - $sw * $mh / $mw) / 2), $mw, $mh, $sw, (int) ($sw * $mh / $mw));
            for ($i = 0; $i < 8; $i++) {
                imagefilter($mid, IMG_FILTER_GAUSSIAN_BLUR);
            }
            imagefilter($mid, IMG_FILTER_BRIGHTNESS, -20);
            imagesetinterpolation($mid, IMG_BILINEAR_FIXED);
            $big = imagescale($mid, $w, $h, IMG_BILINEAR_FIXED);
            imagecopy($out, $big, 0, 0, 0, 0, $w, $h);
        }
        $dw = $sw === imagesy($src) ? $h : (int) round($h * $sw / imagesy($src)); // portrait items (islands) keep their aspect
        imagecopyresampled($out, $src, (int) (($w - $dw) / 2), 0, 0, 0, $dw, $h, $sw, imagesy($src));

        return $this->toJpeg($out);
    }

    private function gd(string $png): \GdImage
    {
        $im = imagecreatefromstring($png);
        if (! $im) {
            throw new RuntimeException('GD could not read the PNG');
        }
        imagealphablending($im, true);

        return $im;
    }

    private function canvas(int $w, int $h): \GdImage
    {
        $im = imagecreatetruecolor($w, $h);
        imagefill($im, 0, 0, imagecolorallocate($im, 255, 255, 255));
        imagealphablending($im, true);

        return $im;
    }

    private function toJpeg(\GdImage $im): string
    {
        imageinterlace($im, true);
        ob_start();
        imagejpeg($im, null, (int) config('render.jpeg_quality', 88));

        return (string) ob_get_clean();
    }

    /**
     * Register a browser (Chromium) render produced elsewhere (agent box) for the CURRENT item state.
     * $files: variant => local file path (full.png, full.jpg, nobg.png, thumb.jpg, og.jpg). Stored under
     * {base}/{hash}-b/ and preferred over the server render until the item changes (new hash).
     */
    public function importBrowserRender(string $type, int $flowId, array $files, ?string $expectHash = null): array
    {
        $src = $this->source($type, $flowId);
        if (! $src) {
            return ['status' => 'missing'];
        }
        $hash = self::hash($type, $src);
        if ($expectHash !== null && $expectHash !== $hash) {
            return ['status' => 'stale', 'error' => 'item changed since the browser render (current hash '.$hash.')', 'hash' => $hash];
        }
        $base = self::basePath($type, $flowId);
        $disk = Storage::disk(config('render.disk'));
        $mimes = ['png' => 'image/png', 'jpg' => 'image/jpeg', 'gif' => 'image/gif', 'mp4' => 'video/mp4', 'webp' => 'image/webp'];
        $bytes = 0;
        foreach ($files as $name => $path) {
            $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
            if (! preg_match('/^[a-z0-9]+\.(png|jpg|gif|mp4|webp)$/', $name) || ! is_file($path)) {
                return ['status' => 'error', 'error' => 'bad variant '.$name];
            }
            $data = file_get_contents($path);
            $bytes += strlen($data);
            $disk->put($base.'/'.$hash.'-b/'.$name, $data, ['ContentType' => $mimes[$ext], 'CacheControl' => (string) config('render.cache_control')]);
        }
        $this->recordBrowserRender($type, $flowId, $hash, array_keys($files), $bytes, self::isAnimated($src['full']));

        return ['status' => 'imported', 'hash' => $hash, 'bytes' => $bytes];
    }

    /**
     * Record a browser render whose files are already on the render disk under {base}/{hash}-b/ (render:import
     * above, or the agent-box worker via the job API) and point latest.json at it.
     */
    public function recordBrowserRender(string $type, int $flowId, string $hash, array $variants, int $bytes, bool $animated, ?int $renderMs = null): RenderedImage
    {
        $base = self::basePath($type, $flowId);
        $variants = array_values(array_unique($variants));
        $record = RenderedImage::updateOrCreate(['item_type' => $type, 'flow_id' => $flowId], [
            'hash' => $hash, 'path' => $base.'/'.$hash.'-b', 'source' => 'browser', 'animated' => $animated,
            'variants' => $variants, 'bytes' => $bytes, 'render_ms' => $renderMs ?? 0, 'warnings' => 0,
            'error' => null, 'rendered_at' => now(),
        ]);
        try {
            Storage::disk(config('render.disk'))->put($base.'/latest.json', json_encode([
                'type' => $type, 'flow_id' => $flowId, 'hash' => $hash, 'source' => 'browser', 'variants' => $variants,
                'base' => config('render.public_url').'/'.$base.'/'.$hash.'-b/', 'rendered_at' => now()->toIso8601String(),
            ], JSON_UNESCAPED_SLASHES), ['ContentType' => 'application/json', 'CacheControl' => 'public, max-age=60']);
        } catch (Throwable $e) {
            report($e); // latest.json is informational; the DB row is what the site uses
        }

        return $record;
    }
}
