<?php

namespace App\Support;

use App\Models\FlovatarTemplate;

/**
 * Flobit combos released with the new Flobits (Dec 2026, templates 908-980 on mainnet): a Flobit whose own <style> has
 * a rule `#<root of another Flobit> ~ #<own root> …` changes its look when a Flovatar wears both, because the site
 * draws every layer flat into one SVG (background, core, accessory, eyeglasses, hat: Flovatar::getFullSvgAttribute) and
 * a general-sibling selector only sees layers drawn BEFORE the reacting one.
 *
 * Pieces are resolved by name + slot in this host's template table (testnet re-created them under other ids; the
 * newest copy wins) and must carry the root id the combo CSS uses, so a renamed or replaced template drops its combos
 * instead of showing a preview that does nothing. Proof against the live templates: `php artisan flovatar:combos`.
 *
 * Page: /flobits/combos (FlobitCombosController, static shell on the headless site).
 */
class FlobitCombos
{
    /** Sample Flovatar core (body … facial hair) the previews are drawn on: mainnet Flovatar #256, no Flobits. */
    public const SAMPLE_ID = 256;

    public const SAMPLE_FILE = 'combos/sample-flovatar-256.svg';

    /** key => name, slot, root id (the top-level group the combo selectors name). */
    public const PIECES = [
        'hood' => ['name' => 'Anonymous Hood', 'category' => 'hat', 'root' => 'anon26b-hood'],
        'mask' => ['name' => 'Anonymous Mask', 'category' => 'eyeglasses', 'root' => 'anon26-mask'],
        'radio' => ['name' => 'Pirate Radio', 'category' => 'accessory', 'root' => 'anon26i-radio'],
        'transmission' => ['name' => 'Transmission', 'category' => 'background', 'root' => 'anon26a-transmission'],
        'tinfoil' => ['name' => 'Tinfoil Hat', 'category' => 'hat', 'root' => 'anon26f-tinfoil'],
    ];

    /**
     * One card each. `reacts` = the piece whose CSS holds the combo (shown alone as "without"); the other pieces are its
     * triggers. `stack` = several combos at once (one preview, no pair to prove).
     */
    public const COMBOS = [
        [
            'key' => 'hood-mask',
            'pieces' => ['hood', 'mask'],
            'reacts' => 'hood',
            'effect' => 'Wear the Mask under the Hood: the inside of the hood goes dark around the mask, the rim lights up and the piping, drawstrings and glyph flicker on in neon.',
        ],
        [
            'key' => 'radio-transmission',
            'pieces' => ['radio', 'transmission'],
            'reacts' => 'radio',
            'effect' => 'Hold the Pirate Radio in front of the Transmission: it goes on air, signal arcs pulse from the antenna and the LED turns green.',
        ],
        [
            'key' => 'tinfoil-transmission',
            'pieces' => ['tinfoil', 'transmission'],
            'reacts' => 'tinfoil',
            'effect' => 'Wear the Tinfoil Hat in front of the Transmission: the hat picks up the signal and sparks crackle around its tip.',
        ],
        [
            'key' => 'tinfoil-radio',
            'pieces' => ['tinfoil', 'radio'],
            'reacts' => 'tinfoil',
            'effect' => 'Hold the Pirate Radio while wearing the Tinfoil Hat: sparks crackle around the tip of the hat.',
            'note' => 'Works on flovatar.com. Some outside viewers (wallets, other marketplaces) draw the hat before the radio and don\'t show the sparks.',
        ],
        [
            'key' => 'signal-stack',
            'pieces' => ['transmission', 'radio', 'tinfoil'],
            'stack' => true,
            'effect' => 'Transmission, Pirate Radio and Tinfoil Hat on one Flovatar: the radio goes on air and the hat sparks, two combos at once.',
        ],
    ];

    public const SLOTS = ['accessory' => 'Accessory', 'background' => 'Background', 'eyeglasses' => 'Eyeglasses', 'hat' => 'Hat'];

    /** Site draw order of the Flobit slots around the core (Flovatar::getFullSvgAttribute). */
    public const ORDER = ['background', 'core', 'accessory', 'eyeglasses', 'hat'];

    /** @var array<string,array>|null memo of resolved pieces (5 small queries; refreshed after 10 min in long workers) */
    protected static ?array $memo = null;

    protected static int $memoAt = 0;

    /**
     * The /flobits/combos page is internal and lives on testnet only (Luca 25 Dec: "La pagina combo resta su testnet ed è
     * per uso interno"): route 404, no static shell and no "Part of a combo" row on any other network; no nav link anywhere.
     */
    public static function pageEnabled(): bool
    {
        return (string) config('services.flow.network') === 'testnet' && ! Chain::isSolana();
    }

    public static function flush(): void
    {
        static::$memo = null;
    }

    /** Resolved pieces: key => {key, id, name, category, slot, rarity, root, svg}; missing/mismatched pieces left out. */
    public static function pieces(): array
    {
        if (static::$memo !== null && time() - static::$memoAt < 600) {
            return static::$memo;
        }
        static::$memoAt = time();
        $out = [];
        foreach (self::PIECES as $key => $p) {
            $t = FlovatarTemplate::query()
                ->where('name', $p['name'])
                ->where('category', $p['category'])
                ->whereNotNull('flow_id')
                ->orderByDesc('flow_id')
                ->first(['flow_id', 'name', 'category', 'rarity', 'svg']);
            $svg = $t ? (string) $t->svg : '';
            if (! $t || ! str_contains($svg, 'id="'.$p['root'].'"')) {
                continue;
            }
            $out[$key] = [
                'key' => $key,
                'id' => (int) $t->flow_id,
                'name' => (string) $t->name,
                'category' => $p['category'],
                'slot' => self::SLOTS[$p['category']],
                'rarity' => strtolower((string) $t->rarity),
                'root' => $p['root'],
                'svg' => $svg,
            ];
        }

        return static::$memo = $out;
    }

    /** Combos whose pieces all resolved, with their pieces attached (page order). */
    public static function combos(): array
    {
        $pieces = self::pieces();
        $out = [];
        foreach (self::COMBOS as $c) {
            if (array_diff($c['pieces'], array_keys($pieces))) {
                continue;
            }
            $c['stack'] = (bool) ($c['stack'] ?? false);
            $c['reacts'] = $c['reacts'] ?? null;
            $c['note'] = $c['note'] ?? null;
            $c['title'] = implode(' + ', array_map(fn ($k) => $pieces[$k]['name'], $c['pieces']));
            $c['without'] = $c['stack'] ? [] : [$c['reacts']];
            $out[] = $c;
        }

        return $out;
    }

    /** First combo a template (flow id) is part of, or null (Flobit type page link). */
    public static function forTemplate(int $flowId): ?array
    {
        foreach (self::pieces() as $key => $p) {
            if ($p['id'] !== $flowId) {
                continue;
            }
            foreach (self::combos() as $c) {
                if (in_array($key, $c['pieces'], true)) {
                    return $c;
                }
            }
        }

        return null;
    }

    public static function sampleSvg(): string
    {
        $path = resource_path(self::SAMPLE_FILE);

        return is_file($path) ? (string) file_get_contents($path) : '';
    }

    /** window.flobitCombos: everything the previews need (each SVG once; the browser composes in site order). */
    public static function payload(): array
    {
        $pieces = self::pieces();

        return [
            'sample' => ['id' => self::SAMPLE_ID, 'svg' => self::sampleSvg()],
            'order' => self::ORDER,
            'pieces' => array_map(fn ($p) => array_intersect_key($p, array_flip(['id', 'name', 'category', 'svg'])), $pieces),
            'combos' => array_map(fn ($c) => array_intersect_key($c, array_flip(['key', 'pieces', 'without', 'stack'])), self::combos()),
        ];
    }

    /**
     * Server-side composition in the site order (Flovatar::getFullSvgAttribute): svgOpen, background, core, accessory,
     * eyeglasses, hat, svgClose. Used by the proof command and the tests; the page composes the same way in the browser.
     */
    public static function compose(array $keys): string
    {
        $pieces = self::pieces();
        $by = [];
        foreach ($keys as $k) {
            if (isset($pieces[$k])) {
                $by[$pieces[$k]['category']] = $pieces[$k]['svg'];
            }
        }
        $svg = '';
        foreach (self::ORDER as $slot) {
            $svg .= $slot === 'core' ? self::sampleSvg() : ($by[$slot] ?? '');
        }

        return config('flovatar.svgOpen').$svg.config('flovatar.svgClose');
    }

    /**
     * Every combo between Flobit layer templates in the DB (flow id range of the reacting template): the reacting
     * template's CSS has a rule whose part before a `~` / `+` combinator names the root id of ANOTHER Flobit layer
     * template (accessory, background, eyeglasses, hat). Hair/facial-hair class triggers (`.cls-N-M ~ …`: hats clipping
     * the hair under them) are not combos and are reported apart. Pairs: "reactingId<-triggerId".
     */
    public static function scan(int $from, int $to): array
    {
        $layers = ['accessory', 'background', 'eyeglasses', 'hat'];
        // root id => the Flobit layer template whose top-level group has it (re-created copies, e.g. on testnet: the
        // newest, like pieces())
        $roots = [];
        foreach (FlovatarTemplate::query()->whereIn('category', $layers)->whereNotNull('flow_id')->orderBy('flow_id')->get(['flow_id', 'svg']) as $t) {
            foreach (self::topLevelIds((string) $t->svg) as $id) {
                $roots[$id] = [(int) $t->flow_id];
            }
        }
        $pairs = [];
        $classTriggers = [];
        $q = FlovatarTemplate::query()->whereBetween('flow_id', [$from, $to])->whereIn('category', $layers)->orderBy('flow_id');
        foreach ($q->get(['flow_id', 'name', 'category', 'svg']) as $t) {
            foreach (self::comboSelectors((string) $t->svg) as $sel) {
                $before = preg_split('/\s*[~+]\s*/', $sel);
                array_pop($before);
                foreach ($before as $part) {
                    if (preg_match_all('/#([\w-]+)/', $part, $m)) {
                        foreach ($m[1] as $id) {
                            foreach ($roots[$id] ?? [] as $trig) {
                                if ($trig !== (int) $t->flow_id) {
                                    $pairs[$t->flow_id.'<-'.$trig] = true;
                                }
                            }
                        }
                    }
                    if (preg_match('/^\s*\.[\w-]+\s*$/', $part)) {
                        $classTriggers[(int) $t->flow_id] = ($classTriggers[(int) $t->flow_id] ?? 0) + 1;
                    }
                }
            }
        }
        $pairs = array_keys($pairs);
        sort($pairs);

        return ['pairs' => $pairs, 'classTriggers' => $classTriggers];
    }

    /** The pairs this page shows, in scan() form ("reactingId<-triggerId"). */
    public static function pagePairs(): array
    {
        $pieces = self::pieces();
        $pairs = [];
        foreach (self::combos() as $c) {
            if ($c['stack']) {
                continue;
            }
            foreach ($c['pieces'] as $k) {
                if ($k !== $c['reacts']) {
                    $pairs[] = $pieces[$c['reacts']]['id'].'<-'.$pieces[$k]['id'];
                }
            }
        }
        sort($pairs);

        return $pairs;
    }

    /** Selectors (comma parts) in the template's <style> blocks that use a sibling combinator. */
    public static function comboSelectors(string $svg): array
    {
        $out = [];
        if (! preg_match_all('#<style[^>]*>(.*?)</style>#si', $svg, $m)) {
            return $out;
        }
        foreach ($m[1] as $css) {
            $css = preg_replace('#/\*.*?\*/#s', '', $css);
            // drop @keyframes bodies (percentages, not selectors)
            $css = preg_replace('/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/', '', $css);
            preg_match_all('/([^{}]+)\{[^{}]*\}/', $css, $r);
            foreach ($r[1] as $sel) {
                if (str_starts_with(trim($sel), '@')) {
                    continue;
                }
                foreach (explode(',', $sel) as $part) {
                    $part = trim($part);
                    if (preg_match('/[~+]/', preg_replace('/\([^)]*\)|\[[^\]]*\]/', '', $part))) {
                        $out[] = $part;
                    }
                }
            }
        }

        return $out;
    }

    /** ids of the fragment's top-level elements (what a sibling selector can match). */
    public static function topLevelIds(string $svg): array
    {
        $svg = preg_replace('#<style.*?</style>#si', '', $svg);
        $depth = 0;
        $ids = [];
        preg_match_all('#<(/?)([a-zA-Z][\w:-]*)([^>]*?)(/?)>#', $svg, $m, PREG_SET_ORDER);
        foreach ($m as [$all, $closing, $name, $attrs, $self]) {
            if ($closing) {
                $depth--;

                continue;
            }
            if ($depth === 0 && preg_match('/\bid="([^"]+)"/', $attrs, $id)) {
                $ids[] = $id[1];
            }
            if (! $self) {
                $depth++;
            }
        }

        return $ids;
    }
}
