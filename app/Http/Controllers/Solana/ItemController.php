<?php

namespace App\Http\Controllers\Solana;

use App\Chain\Solana\Addresses;
use App\Chain\Solana\Art;
use App\Chain\Solana\CategoryMap;
use App\Chain\Solana\Reader;
use App\Chain\Solana\SolSite;
use App\Http\Controllers\Controller;
use App\Support\Chain;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Item pages of the Solana host (docs/SOLANA-SITE.md §F2/F4): /flovatars/{id}, /flobots/{id}, /components/{id} (the Flow
 * URL shapes, with or without the trailing owner address). The item is read live from its PDA ["asset", kind, id]:
 * on Solana → art (with the Flobits worn ON SOLANA), traits, slots, owner, and the owner's actions (equip / unequip /
 * gift, resources/js/sol-site); still on Flow → "On Flow" card with the Flow page and the Portal.
 */
class ItemController extends Controller
{
    public function flovatar(string $id, ?string $address = null)
    {
        return $this->show('flovatar', $id);
    }

    public function flobot(string $id, ?string $address = null)
    {
        return $this->show('flobot', $id);
    }

    public function flobit(string $id, ?string $address = null)
    {
        return $this->show('flobit', $id);
    }

    public function collectible(string $id, ?string $address = null)
    {
        return $this->show('collectible', $id);
    }

    /** Flovatar art as it looks on Solana (Flow face + Solana slots; minted on Solana: composed from its templates). */
    public function flovatarSvg(string $id)
    {
        $item = $this->read('flovatar', $id);
        // an extra instance's Flovatar has no Flow twin: composed from its templates (origin of that instance)
        $extra = $item && Art::isExtra($item['program'] ?? null);
        $svg = $item ? ((! $extra ? Art::flovatarSvg($id, $item['slots']) : null) ?? Art::composedSvg('flovatar', (array) $item['attributes'], $item['slots'], $item['program'] ?? null)) : null;
        if ($svg === null) {
            abort(404);
        }

        return response($svg)->header('Content-Type', 'image/svg+xml')->header('Cache-Control', 'public, max-age=15');
    }

    /**
     * A Flow mainnet Flovatar without background, as on flovatar.com (the homepage stage of the Solana host: Luca 16 Dec),
     * fetched from the art host (SOLANA_CHAIN_ART_HOST) and kept a day: same origin, so the stage can read its layers.
     */
    public function flowNobgSvg(string $id)
    {
        $host = Art::host();
        abort_if($host === '' || (int) $id < 1 || (int) $id > 100000, 404);
        // kept with no expiry and refreshed once a day; a failed refresh serves the copy we have (the stage never goes blank)
        $key = 'sol:flow-nobg:v2:'.(int) $id;
        $have = \Illuminate\Support\Facades\Cache::get($key);
        $svg = is_array($have) ? (string) ($have['svg'] ?? '') : '';
        if ($svg === '' || (int) ($have['at'] ?? 0) < time() - 86400) {
            $status = 503;
            try {
                $r = \Illuminate\Support\Facades\Http::timeout(10)->retry(2, 200, throw: false)->get($host.'/api/image/nobg/'.(int) $id);
                $body = $r->successful() ? (string) $r->body() : '';
                $status = $r->status() === 404 ? 404 : 503;
                if ($body !== '' && str_contains(substr($body, 0, 512), '<svg') && str_contains((string) $r->header('Content-Type'), 'svg')) {
                    $svg = $body;
                    \Illuminate\Support\Facades\Cache::forever($key, ['at' => time(), 'svg' => $svg]);
                }
            } catch (\Throwable $e) {
                // keep what we have
            }
            abort_if($svg === '', $status);
        }

        return response($svg)->header('Content-Type', 'image/svg+xml')->header('Cache-Control', 'public, max-age=86400')
            ->header('X-Content-Type-Options', 'nosniff');
    }

    /** Flobot / Likee art composed from the asset's template attributes (+ the background worn on Solana). */
    public function composedSvg(string $kind, string $id)
    {
        $item = $this->read($kind, $id);
        $svg = $item ? Art::composedSvg($kind, (array) $item['attributes'], $item['slots'], $item['program'] ?? null) : null;
        if ($svg === null) {
            abort(404);
        }

        return response($svg)->header('Content-Type', 'image/svg+xml')->header('Cache-Control', 'public, max-age=15');
    }

    private function read(string $kind, string $id): ?array
    {
        if (! preg_match('/^\d{1,20}$/', $id)) {
            abort(404);
        }
        try {
            return Reader::make()->item($kind, $id);
        } catch (Throwable $e) {
            report($e);

            return null;
        }
    }

    private function show(string $kind, string $id)
    {
        $item = $this->read($kind, $id);
        $flow = $this->flowRow($kind, $id);
        if ($item && ($item['program'] ?? null) && $item['program'] !== \App\Chain\Solana\Addresses::program()) {
            $flow = null; // an extra instance's item (builders devnet) is no Flow item: no Flow twin, art from its own templates
        }
        if (! $item && ! $flow) {
            abort(404);
        }
        $templates = $this->templateNames($item, $flow, $kind);
        $map = $item && in_array($kind, ['flovatar', 'flobot', 'flobit'], true) ? CategoryMap::load(null, $item['program'] ?? null) : null;
        $flowPath = \App\Chain\CrossChainMap::ITEM_PATHS[$kind].'/'.$id.($flow && $flow->flow_address ? '/'.$flow->flow_address : '');
        // canonical = the host where the item lives now (Luca Q10 a; App\Support\CrossChain, track W1)
        \App\Support\CrossChain::setCanonical($item ? rtrim(Chain::solanaUrl(), '/').'/'.\App\Chain\CrossChainMap::ITEM_PATHS[$kind].'/'.$id : Chain::flowUrl().'/'.$flowPath);
        $data = [
            'kind' => $kind,
            'id' => $id,
            'item' => $item,
            'flow' => $flow,
            'templates' => $templates,
            'title' => self::title($item, $flow),
            'layers' => $kind === 'collectible' ? $this->likeeLayers($item, $flow) : [],
            'image' => $this->image($kind, $id, $item, $flow),
            'flowUrl' => Chain::flowUrl().'/'.$flowPath,
            'portalUrl' => Chain::portalUrl(),
            'slotOf' => fn ($tid) => $map?->slot($tid),
            'program' => $item['program'] ?? null,
            'client' => SolSite::clientConfig([
                'item' => $item ? [
                    'kind' => $kind, 'flowId' => $id, 'address' => $item['address'], 'owner' => $item['owner'],
                    'program' => $item['program'] ?? \App\Chain\Solana\Addresses::program(), 'collection' => $item['collection'] ?? null,
                    'series' => $item['series'] ?? 1, 'slots' => $item['slots'], 'templateId' => $item['template_id'],
                    'wornBy' => $item['worn_by'] ?? null, 'listed' => (bool) ($item['listing'] ?? null),
                    'attributes' => SolSite::buildersEnabled() ? (array) ($item['attributes'] ?? []) : null,
                    'name' => self::title($item, null),
                ] : null,
            ]),
        ];

        return response()->view('sol-site.item', $data);
    }

    private function flowRow(string $kind, string $id): ?object
    {
        $table = ['flovatar' => 'flovatars', 'flobot' => 'flobots', 'flobit' => 'flovatar_components', 'collectible' => 'dust_collectibles'][$kind];
        try {
            $cols = $kind === 'flobit' ? ['flow_id', 'flow_address', 'flovatar_template_id as template_id'] : ['flow_id', 'flow_address', 'name'];

            return DB::table(\App\Chain\FlowCatalog::table($table))->where('flow_id', $id)->first($cols);
        } catch (Throwable) {
            return null;
        }
    }

    /**
     * Display name: the on-chain `name` attribute (set_name), else the part after " · " of the Core name
     * ("Flovatar #6721 · Lumen"), else a Core name without "#", else the Flow row's name; '' = none.
     */
    public static function title(?array $item, ?object $flow): string
    {
        $attr = trim((string) ($item['attributes']['name'] ?? ''));
        if ($attr !== '') {
            return $attr;
        }
        $core = (string) ($item['name'] ?? '');
        if (str_contains($core, ' · ')) {
            return trim(substr($core, strrpos($core, ' · ') + strlen(' · ')));
        }
        if ($core !== '' && ! str_contains($core, '#')) {
            return $core;
        }

        return trim((string) ($flow->name ?? ''));
    }

    /** Likee layers: [{layer, name (series layer name), template id, template name}] from the asset (or nothing). */
    private function likeeLayers(?array $item, ?object $flow): array
    {
        if (! $item) {
            return [];
        }
        $a = (array) $item['attributes'];
        $sid = (int) ($a['series'] ?? 1);
        $ids = [];
        for ($l = 1; $l <= 8; $l++) {
            if ((int) ($a['layer_'.$l] ?? 0) > 0) {
                $ids[$l] = (int) $a['layer_'.$l];
            }
        }
        try {
            if (Art::originFor($item['program'] ?? null) !== '') {
                $layerNames = (array) (\App\Chain\Solana\RemoteTemplates::likeeSeriesRow($sid)['layers'] ?? []);
                $names = array_map(fn ($t) => $t['name'], \App\Chain\Solana\RemoteTemplates::dustTemplates($sid));
            } else {
                $layerNames = (array) optional(\App\Models\DustSeries::where('flow_id', $sid)->first(['layers']))->layers?->all();
                $names = Art::hostFor($item['program'] ?? null) === '' ? DB::table('dust_templates')->where('dust_series_id', $sid)->whereIn('flow_id', array_values($ids))->pluck('name', 'flow_id')->all() : [];
            }
        } catch (Throwable) {
            $layerNames = [];
            $names = [];
        }
        $out = [];
        foreach ($ids as $l => $tid) {
            $ln = $layerNames[$l] ?? $layerNames[(string) $l] ?? null;
            $out[] = ['layer' => $l, 'label' => is_array($ln) ? (string) ($ln['name'] ?? 'Layer '.$l) : 'Layer '.$l, 'template' => $tid, 'name' => (string) ($names[$tid] ?? '')];
        }

        return $out;
    }

    /** template id => name (the Flow template table; '' when unknown). */
    private function templateNames(?array $item, ?object $flow, string $kind): array
    {
        $ids = [];
        if ($item) {
            foreach (['body', 'hair', 'facial_hair', 'eyes', 'nose', 'mouth', 'clothing', 'head', 'arms', 'legs', 'face'] as $k) {
                if (isset($item['attributes'][$k]) && (int) $item['attributes'][$k] > 0) {
                    $ids[] = (int) $item['attributes'][$k];
                }
            }
            foreach ($item['slots'] as $s) {
                $ids[] = (int) $s['template_id'];
            }
            if ($kind !== 'collectible' && $item['template_id']) {
                $ids[] = (int) $item['template_id'];
            }
        }
        if ($flow && isset($flow->template_id)) {
            $ids[] = (int) $flow->template_id;
        }
        if (! $ids || Art::hostFor($item['program'] ?? null) !== '') {
            // templates drawn from another host (SOLANA_CHAIN_ART_HOST, e.g. devnet crossings from Flow testnet) have ids
            // that don't match this DB's template table: show "Template #id" rather than a wrong name
            return [];
        }
        try {
            return DB::table('flovatar_templates')->whereIn('flow_id', array_unique($ids))->pluck('name', 'flow_id')->map(fn ($n) => (string) $n)->all();
        } catch (Throwable) {
            return [];
        }
    }

    private function image(string $kind, string $id, ?array $item, ?object $flow): string
    {
        if ($kind === 'flobit') {
            $tid = $item['template_id'] ?? ($flow->template_id ?? null);

            return $tid ? Art::templateImage($tid, $item['program'] ?? null) : '/images/sol-placeholder.svg';
        }
        if (! $item) {
            return Art::itemImage($kind, $id, false);
        }

        if ($kind === 'collectible' && ! empty($item['slots']['background'])) {
            // Psyche Likee wearing a background on Solana: its look differs from the Flow image
            return '/sol/image/collectible/'.$id.'.svg';
        }

        return Art::itemImage($kind, $id, true, (bool) $flow, $item['image'] ?? null, $item['program'] ?? null);
    }
}
