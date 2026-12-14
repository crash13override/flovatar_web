<?php

namespace App\Support;

use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Throwable;

/**
 * Site takeover layer, avatar overlay tool and hidden code page (config/takeover.php, docs/TAKEOVER.md).
 *
 * Three stealth-gated features (config/stealth.php):
 *   takeover  TAKEOVER_MODE   a light overlay script on every page (glitch bursts + dismissible strip + countdown)
 *   pfp       PFP_TOOL_MODE   /{tool_path}: put an overlay image on any Flovatar and download PNGs (client-side canvas)
 *   puzzle    PUZZLE_MODE     /{tool_path}/{code}: hidden page, exists only with the right code (server .env)
 *
 * Off = nothing at all (no routes, no markup, no script, no static object). All content (texts, phases, countdown
 * targets, images) is read at runtime from a JSON file + asset folder on the server, so it can change without a deploy:
 * the public config only ever contains the phase that has STARTED (future texts never leave the server).
 */
class Takeover
{
    public const STYLES = ['glitch', 'liberated', 'calm'];

    public const ASSET_RE = '[a-z0-9][a-z0-9_-]{0,63}\.(svg|png|webp|jpg)';

    private static ?array $raw = null;

    private static ?string $rawKey = null;

    // ------------------------------------------------------------------ switches

    public static function overlayEnabled(?Request $request = null): bool
    {
        return Stealth::visible('takeover', $request);
    }

    public static function toolEnabled(?Request $request = null): bool
    {
        return Stealth::visible('pfp', $request);
    }

    public static function puzzleEnabled(?Request $request = null): bool
    {
        return self::puzzleCode() !== null && Stealth::visible('puzzle', $request);
    }

    /** Routes registered: any of the three modes is stealth/on (config only, route:cache safe). */
    public static function active(): bool
    {
        return Stealth::active('takeover') || Stealth::active('pfp') || Stealth::active('puzzle');
    }

    public static function toolPath(): string
    {
        $p = trim((string) config('takeover.tool_path', 'pfp'), '/');

        return preg_match('/^[a-z0-9][a-z0-9-]{0,31}$/', $p) ? $p : 'pfp';
    }

    /** The hidden page code from the server .env, or null when unset/invalid (= the page cannot exist). */
    public static function puzzleCode(): ?string
    {
        $c = trim((string) config('takeover.puzzle_code', ''));

        return preg_match('/^[A-Za-z0-9-]{8,64}$/', $c) ? $c : null;
    }

    /** Case-insensitive, constant-time code check (dashes/spaces ignored). */
    public static function codeMatches(?string $candidate, ?string $code = null): bool
    {
        $code ??= self::puzzleCode();
        if ($code === null || $candidate === null) {
            return false;
        }

        return hash_equals(self::normalizeCode($code), self::normalizeCode($candidate));
    }

    public static function normalizeCode(string $s): string
    {
        return strtolower((string) preg_replace('/[^A-Za-z0-9]/', '', $s));
    }

    public static function puzzleQuestKey(): string
    {
        $k = (string) config('takeover.puzzle_quest', 'code_reward');

        return preg_match('/^[a-z0-9_]{1,48}$/', $k) ? $k : 'code_reward';
    }

    // ------------------------------------------------------------------ runtime config (server file)

    /** Parsed JSON file (memoised per file mtime) or null. Never throws. */
    public static function raw(): ?array
    {
        $path = (string) config('takeover.config_path');
        try {
            if ($path === '' || ! is_file($path)) {
                return null;
            }
            $key = $path.'@'.filemtime($path).':'.filesize($path);
            if (self::$rawKey !== $key) {
                $data = json_decode((string) file_get_contents($path), true);
                self::$raw = is_array($data) ? $data : null;
                self::$rawKey = $key;
            }
        } catch (Throwable) {
            return null;
        }

        return self::$raw;
    }

    public static function flushMemo(): void
    {
        self::$raw = null;
        self::$rawKey = null;
    }

    private static function time($v): ?Carbon
    {
        if (! is_string($v) || $v === '') {
            return null;
        }
        try {
            return Carbon::parse($v)->utc();
        } catch (Throwable) {
            return null;
        }
    }

    private static function str($v, int $max = 2000): ?string
    {
        if (! is_string($v)) {
            return null;
        }
        $v = trim($v);

        return $v === '' ? null : mb_substr($v, 0, $max);
    }

    /** Only same-site paths or https URLs (no javascript:, data:, …). */
    private static function link($v): ?array
    {
        if (! is_array($v)) {
            return null;
        }
        $url = self::str($v['url'] ?? null, 300);
        if (! $url || ! (preg_match('#^/[A-Za-z0-9/_\-.?=&%]*$#', $url) || preg_match('#^https://[A-Za-z0-9.\-]+(/[A-Za-z0-9/_\-.?=&%]*)?$#', $url))) {
            return null;
        }

        return ['url' => $url, 'label' => self::str($v['label'] ?? null, 80) ?? $url];
    }

    /** Current phase (last one whose `from` has passed) or null; plus the time the layer ends. */
    public static function currentPhase(Carbon $now, ?array $raw = null): ?array
    {
        $raw ??= self::raw();
        if (! $raw) {
            return null;
        }
        $until = self::time($raw['until'] ?? null);
        if ($until && $now->gte($until)) {
            return null;
        }
        $current = null;
        $currentFrom = null;
        foreach ((array) ($raw['phases'] ?? []) as $p) {
            $from = is_array($p) ? self::time($p['from'] ?? null) : null;
            if (! $from || $from->gt($now)) {
                continue;
            }
            if (! $currentFrom || $from->gte($currentFrom)) {
                $current = $p;
                $currentFrom = $from;
            }
        }
        if (! $current) {
            return null;
        }
        $current['_from'] = $currentFrom;

        return $current;
    }

    /** Is a declared asset published at $now for a visible feature? Returns its feature or null. */
    public static function assetAllowed(string $file, Carbon $now, ?Request $request = null): bool
    {
        $raw = self::raw();
        $def = $raw['assets'][$file] ?? null;
        if (! is_array($def) || ! preg_match('/^'.self::ASSET_RE.'$/', $file)) {
            return false;
        }
        $from = self::time($def['from'] ?? null);
        if ($from && $from->gt($now)) {
            return false;
        }
        $for = array_values(array_intersect((array) ($def['for'] ?? ['takeover']), ['takeover', 'pfp', 'puzzle']));
        foreach ($for as $f) {
            if ($f === 'puzzle' ? self::puzzleEnabled($request) : Stealth::visible($f, $request)) {
                return true;
            }
        }

        return false;
    }

    public static function assetUrl(?string $file): ?string
    {
        if (! $file || ! preg_match('/^'.self::ASSET_RE.'$/', $file)) {
            return null;
        }
        $path = rtrim((string) config('takeover.assets_dir'), '/').'/'.$file;
        $v = is_file($path) ? substr((string) md5_file($path), 0, 10) : '0';

        return '/api/v2/takeover/asset/'.$file.'?v='.$v;
    }

    /**
     * What the browser may see at $now (JSON of GET /api/v2/takeover). Only the started phase, the next target time +
     * label, and the tool settings when that feature is visible. Never a future phase's text.
     */
    public static function publicConfig(Carbon $now, ?Request $request = null): array
    {
        $raw = self::raw() ?? [];
        $out = ['v' => 1, 'now' => $now->toIso8601ZuluString()];

        if (self::overlayEnabled($request)) {
            $phase = self::currentPhase($now, $raw);
            $overlay = ['active' => false, 'refresh' => 600];
            if ($phase) {
                $style = in_array($phase['style'] ?? 'glitch', self::STYLES, true) ? ($phase['style'] ?? 'glitch') : 'glitch';
                $text = $phase['text'] ?? null;
                $lines = array_values(array_filter(array_map(fn ($l) => self::str($l, 400), is_array($text) ? $text : [$text])));
                $next = null;
                $nextAt = self::time($phase['next']['at'] ?? null);
                if ($nextAt && $nextAt->gt($now)) {
                    $next = ['at' => $nextAt->toIso8601ZuluString(), 'label' => self::str($phase['next']['label'] ?? null, 80)];
                }
                $g = (array) ($raw['glitch'] ?? []);
                $pg = (array) ($phase['glitch'] ?? []);
                $min = max(8, (int) ($pg['min'] ?? $g['min'] ?? 25));
                $max = max($min, (int) ($pg['max'] ?? $g['max'] ?? 70));
                $overlay = [
                    'active' => true,
                    'id' => self::str($phase['id'] ?? $phase['key'] ?? null, 40) ?? 'p'.$phase['_from']->getTimestamp(),
                    'style' => $style,
                    'from' => $phase['_from']->toIso8601ZuluString(),
                    'title' => self::str($phase['title'] ?? null, 120),
                    'lines' => $lines,
                    'link' => self::link($phase['link'] ?? null),
                    'next' => $next,
                    'glitch' => ['min' => $min, 'max' => $max, 'intensity' => max(0, min(1, (float) ($pg['intensity'] ?? $g['intensity'] ?? 0.6)))],
                    'glyph' => self::assetAllowed((string) ($raw['glyph'] ?? ''), $now, $request) ? self::assetUrl($raw['glyph']) : null,
                    'signature' => self::str($raw['signature'] ?? null, 200),
                    'labels' => array_filter(array_map(fn ($v) => self::str($v, 60), array_intersect_key((array) ($raw['labels'] ?? []), array_flip(['next', 'dismiss', 'calm', 'open', 'now'])))),
                    // re-read at the next target (the client adds jitter) or every 10 minutes
                    'refresh' => 600,
                ];
                // phase ends at `until` → also refresh then
                $until = self::time($raw['until'] ?? null);
                if ($until && $until->gt($now)) {
                    $overlay['until'] = $until->toIso8601ZuluString();
                }
            }
            $out['overlay'] = $overlay;
        }

        if (self::toolEnabled($request)) {
            $t = (array) ($raw['tool'] ?? []);
            $overlayFile = (string) ($t['overlay'] ?? '');
            $out['tool'] = [
                'overlay' => self::assetAllowed($overlayFile, $now, $request) ? self::assetUrl($overlayFile) : null,
                'tag' => self::str($t['tag'] ?? null, 60),
                'title' => self::str($t['title'] ?? null, 120),
                'intro' => self::str($t['intro'] ?? null, 600),
                'labels' => array_filter(array_map(fn ($v) => self::str($v, 80), (array) ($t['labels'] ?? []))),
                'placeholder' => $overlayFile === '' || ! self::assetAllowed($overlayFile, $now, $request),
            ];
        }

        return $out;
    }

    /** window.TAKEOVER for the overlay script (same for every visitor: no user data, static-safe). */
    public static function bootstrap(): array
    {
        return ['config' => (string) config('takeover.config_url', '/api/v2/takeover')];
    }

    /** Puzzle page content from the server file (only rendered when the page exists). */
    public static function puzzleContent(): array
    {
        $p = (array) (self::raw()['puzzle'] ?? []);
        $lines = $p['message'] ?? [];

        return [
            'title' => self::str($p['title'] ?? null, 120),
            'lines' => array_values(array_filter(array_map(fn ($l) => self::str($l, 600), is_array($lines) ? $lines : [$lines]))),
            'glyph' => self::assetAllowed((string) (self::raw()['glyph'] ?? ''), now()->utc()) ? self::assetUrl(self::raw()['glyph']) : null,
            'signature' => self::str(self::raw()['signature'] ?? null, 200),
            'labels' => array_filter(array_map(fn ($v) => self::str($v, 120), (array) ($p['labels'] ?? []))),
        ];
    }
}
