<?php

namespace App\Http\Controllers;

use App\Support\PublicCache;
use App\Support\Stealth;
use App\Support\Takeover;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Symfony\Component\HttpFoundation\Response;

/**
 * Takeover layer runtime config + assets, avatar overlay tool page, hidden code page (App\Support\Takeover).
 * Routes exist only while one of TAKEOVER_MODE / PFP_TOOL_MODE / PUZZLE_MODE is stealth or on; every action 404s for
 * requests that may not see its feature. Answers rendered for a stealth-gated request are never shared (private).
 */
class TakeoverController extends Controller
{
    private function gatedOnly(Request $request, array $features): bool
    {
        foreach ($features as $f) {
            if (Stealth::mode($f) === 'on') {
                return false;
            }
        }

        return true;
    }

    private function cache(Response $r, bool $private, int $ttl): Response
    {
        $r->headers->set('Cache-Control', $private ? PublicCache::PRIVATE_HEADER : "public, max-age=0, s-maxage={$ttl}, stale-while-revalidate=30");
        $r->headers->set('X-Content-Type-Options', 'nosniff');
        $r->headers->remove('Set-Cookie');

        return $r;
    }

    private function notFound(): Response
    {
        // never cached: a stealth visitor must not get an anonymous 404 from the edge
        return response()->json(['error' => 'Not found'], 404)->header('Cache-Control', 'no-store');
    }

    /** GET /api/v2/takeover — what the overlay / tool may show right now. */
    public function config(Request $request): Response
    {
        $overlay = Takeover::overlayEnabled($request);
        $tool = Takeover::toolEnabled($request);
        if (! $overlay && ! $tool) {
            return $this->notFound();
        }
        $now = now()->utc();
        $preview = false;
        // stealth testers can preview any moment (?at=2026-01-01T17:00:00Z); never for the public
        if ($request->query('at') && Stealth::gated($request)) {
            try {
                $now = Carbon::parse((string) $request->query('at'))->utc();
                $preview = true;
            } catch (\Throwable) {
            }
        }
        $private = $preview || $this->gatedOnly($request, array_filter([$overlay ? 'takeover' : null, $tool ? 'pfp' : null]))
            || (Stealth::anyStealth() && Stealth::gated($request));

        return $this->cache(response()->json(Takeover::publicConfig($now, $request)), $private, max(10, (int) config('takeover.config_ttl', 60)));
    }

    /** GET /api/v2/takeover/asset/{file} — images declared in the runtime config, only once published. */
    public function asset(Request $request, string $file): Response
    {
        $previewOnly = false;
        if (! Takeover::assetAllowed($file, now()->utc(), $request)) {
            // stealth testers previewing a later phase (?tk_at=) may load assets published later; never shared
            if (! (Stealth::gated($request) && Takeover::assetAllowed($file, Carbon::create(2100, 1, 1), $request))) {
                return $this->notFound();
            }
            $previewOnly = true;
        }
        $path = rtrim((string) config('takeover.assets_dir'), '/').'/'.$file;
        if (! is_file($path)) {
            return $this->notFound();
        }
        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        $type = ['svg' => 'image/svg+xml', 'png' => 'image/png', 'webp' => 'image/webp', 'jpg' => 'image/jpeg'][$ext];
        $r = response()->file($path, ['Content-Type' => $type]);
        if ($ext === 'svg') {
            // opened directly: no scripts, no external loads
            $r->headers->set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox");
        }
        $private = $previewOnly || (Stealth::anyStealth() && Stealth::gated($request) && $this->gatedOnly($request, ['takeover', 'pfp', 'puzzle']));

        return $this->cache($r, $private, 300);
    }

    /** GET /{tool_path} — the avatar overlay tool (static shell; everything happens in the browser). */
    public function tool()
    {
        abort_unless(Takeover::toolEnabled(), 404);

        return response()->view('takeover.tool', ['toolPath' => Takeover::toolPath()]);
    }

    /** GET /{tool_path}/{code} — exists only with the right code while PUZZLE_MODE is visible. */
    public function puzzle(string $code)
    {
        abort_unless(Takeover::puzzleEnabled() && Takeover::codeMatches($code), 404);
        if ($code !== Takeover::puzzleCode()) {
            // same code typed in another case: one canonical URL (the static site only has the canonical object)
            return redirect('/'.Takeover::toolPath().'/'.Takeover::puzzleCode(), 301);
        }

        return response()->view('takeover.puzzle', [
            'content' => Takeover::puzzleContent(),
            'questKey' => Takeover::puzzleQuestKey(),
            'code' => Takeover::puzzleCode(),
            'questsOn' => \App\Support\DustQuests::enabled(),
        ])->header('X-Robots-Tag', 'noindex, nofollow');
    }
}
