<?php

namespace App\Chain\Solana;

use App\Support\TemplateSvgs;

/**
 * Art for the Solana pages. A Flovatar's face never changes, its worn Flobits do: the Solana image is the Flow base SVG
 * (flovatars.svg, same id) with the Flobits worn ON SOLANA drawn in Flow's order (background, base, accessory,
 * eyeglasses, hat — Flovatar::getFullSvgAttribute), so an equip on Solana shows at once. Flobit art = the template
 * image; Flobots / Collectibles = the Flow render. SOLANA_CHAIN_ART_HOST points template/Flow art at another host
 * (devnet crossings come from Flow testnet, whose template ids differ from mainnet).
 */
class Art
{
    public static function host(): string
    {
        return (string) config('solana_chain.art_host', '');
    }

    /**
     * Templates origin of an item's instance: SOLANA_BUILDERS_TEMPLATES_ORIGIN for the EXTRA instances (their template ids
     * are the builders program's = mainnet's, App\Chain\Solana\RemoteTemplates), '' for the default instance.
     */
    public static function originFor(?string $program): string
    {
        if ($program === null || $program === '' || $program === Addresses::program()) {
            return '';
        }

        return RemoteTemplates::origin();
    }

    /** An extra instance's item (not the default program's): no Flow twin, art from its own templates origin. */
    public static function isExtra(?string $program): bool
    {
        return $program !== null && $program !== '' && $program !== Addresses::program();
    }

    /**
     * Host of an item's template art: an extra instance = its templates origin ('' = this site's DB: a testnet-native
     * builders instance on a testnet-DB server); the default instance = SOLANA_CHAIN_ART_HOST ('' = this site).
     */
    /**
     * Template SVGs of this item's instance come from the templates origin (RemoteTemplates): an extra instance, or the
     * default instance when the Flow side is another schema (SOLANA_CHAIN_FLOW_SCHEMA = mainnet: template ids are
     * mainnet's, not this DB's).
     */
    public static function remoteTemplates(?string $program = null): bool
    {
        if (self::isExtra($program)) {
            return RemoteTemplates::origin() !== '';
        }

        return \App\Chain\FlowCatalog::schema() !== '' && RemoteTemplates::origin() !== '';
    }

    public static function hostFor(?string $program): string
    {
        return self::isExtra($program) ? self::originFor($program) : self::host();
    }

    public static function templateImage(int|string|null $templateId, ?string $program = null): string
    {
        return self::hostFor($program).'/api/image/template/'.(int) $templateId;
    }

    public static function itemImage(string $kind, string $flowId, bool $onSolana, bool $hasFlowRow = true, ?string $solImage = null, ?string $program = null): string
    {
        // minted on Solana (builders: no Flow row) or a Flobot on Solana: composed from its template attributes (an
        // extra instance composes from its templates origin even when SOLANA_CHAIN_ART_HOST is set)
        if ($onSolana && (self::host() === '' || self::isExtra($program) || self::remoteTemplates($program)) && (($kind !== 'flobit' && ! $hasFlowRow) || $kind === 'flobot')) {
            return '/sol/image/'.$kind.'/'.$flowId.'.svg';
        }

        return match ($kind) {
            'flovatar' => $onSolana ? ($hasFlowRow ? '/sol/image/flovatar/'.$flowId.'.svg' : ($solImage ?: '/images/sol-placeholder.svg')) : self::host().'/api/image/'.$flowId,
            'flobot' => self::hostFor($program).'/api/image/flobot/'.$flowId,
            'collectible' => self::hostFor($program).'/api/image/collectible/'.$flowId,
            default => $solImage ?: '/images/sol-placeholder.svg',
        };
    }

    /**
     * Full SVG of a Flovatar as it looks on Solana: base face from the Flow row + the Solana slots.
     *
     * @param  array<string, array{template_id: int}>  $slots  slot => worn Flobit
     */
    public static function flovatarSvg(string $flowId, array $slots, bool $background = true): ?string
    {
        $f = \Illuminate\Support\Facades\DB::table(\App\Chain\FlowCatalog::table('flovatars'))->where('flow_id', $flowId)->first(['svg']);
        if (! $f || ! $f->svg) {
            return null;
        }
        $remote = self::remoteTemplates();
        $t = fn (string $slot) => isset($slots[$slot]) ? (string) ($remote ? RemoteTemplates::templateSvg((int) $slots[$slot]['template_id']) : TemplateSvgs::get((int) $slots[$slot]['template_id'])) : '';

        return config('flovatar.svgOpen').($background ? $t('background') : '').$f->svg.$t('accessory').$t('eyeglasses').$t('hat').config('flovatar.svgClose');
    }

    /**
     * SVG of a Solana asset composed from its on-chain template attributes (the builders write them; claims carry them):
     * Flovatar = background, body, clothing, hair, eyes, nose, mouth, facial hair, accessory, eyeglasses, hat (the order of
     * the minted image, resources/js/app/builder.js); Flobot = background, legs, body, arms, head, face (Flobot builder);
     * Likee = the series' svg_prefix + layer 1..8 templates + svg_suffix (Likee builder); a worn Flovatar background
     * (Psyche Likee background, equip_host kind 4) takes the layer-1 slot, drawn first like Flow getSvg(). Null when
     * nothing is known.
     *
     * @param  array<string, string>  $attrs  the asset's attributes
     * @param  array<string, array{template_id: int}>  $slots  worn Flobits on Solana
     */
    public static function composedSvg(string $kind, array $attrs, array $slots = [], ?string $program = null): ?string
    {
        $remote = self::remoteTemplates($program);
        $tpl = fn ($id) => (int) $id > 0 ? ($remote ? RemoteTemplates::templateSvg((int) $id) : (string) TemplateSvgs::get((int) $id)) : '';
        $slot = fn (string $s) => isset($slots[$s]) ? $tpl($slots[$s]['template_id']) : '';
        if ($kind === 'flovatar') {
            $body = '';
            foreach (['body', 'clothing', 'hair', 'eyes', 'nose', 'mouth', 'facial_hair'] as $k) {
                $body .= $tpl($attrs[$k] ?? 0);
            }

            return $body === '' ? null : config('flovatar.svgOpen').$slot('background').$body.$slot('accessory').$slot('eyeglasses').$slot('hat').config('flovatar.svgClose');
        }
        if ($kind === 'flobot') {
            $body = '';
            foreach (['legs', 'body', 'arms', 'head', 'face'] as $k) {
                $body .= $tpl($attrs[$k] ?? 0);
            }

            return $body === '' ? null : config('flovatar.svgOpenFlobot').$slot('background').$body.config('flovatar.svgClose');
        }
        if ($kind === 'collectible') {
            $sid = (int) ($attrs['series'] ?? 1);
            $series = $remote ? (object) (RemoteTemplates::likeeSeriesRow($sid) ?? []) : \App\Models\DustSeries::where('flow_id', $sid)->first(['svg_prefix', 'svg_suffix']);
            if (! $series || ($remote && ! isset($series->flow_id))) {
                return null;
            }
            $ids = [];
            for ($l = 1; $l <= 8; $l++) {
                if ((int) ($attrs['layer_'.$l] ?? 0) > 0) {
                    $ids[] = (int) $attrs['layer_'.$l];
                }
            }
            $svgs = $remote ? array_map(fn ($t) => $t['svg'], RemoteTemplates::dustTemplates($sid))
                : \App\Models\DustTemplate::where('dust_series_id', $sid)->whereIn('flow_id', $ids)->pluck('svg', 'flow_id');
            $body = '';
            foreach ($ids as $id) {
                $body .= (string) ($svgs[$id] ?? '');
            }
            if ($body !== '' && isset($slots['background'])) {
                // first = behind every layer (the program refuses it next to a layer-1 accessory, so nothing to replace)
                $body = $slot('background').$body;
            }

            return $body === '' ? null : (($series->svg_prefix ?? '') ?: config('flovatar.svgOpenCollectible')).$body.(($series->svg_suffix ?? '') ?: config('flovatar.svgCloseCollectible'));
        }

        return null;
    }
}
