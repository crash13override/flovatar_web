<?php

namespace App\Services\SolanaIslands;

use App\Chain\Solana\Addresses;
use App\Chain\Solana\Art;
use App\Chain\Solana\AssetData;
use App\Chain\Solana\CategoryMap;
use App\Chain\Solana\CollectionData;
use App\Chain\Solana\RemoteTemplates;
use App\Chain\Solana\SolanaRpc;
use App\Http\Controllers\Fub\FubPagesController;
use App\Models\Flovatar;
use App\Models\SolFubDraftItem;
use App\Services\Islands\ResidentArt;
use App\Support\TemplateSvgs;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

/**
 * Art of a resident asset as a data: URI (what /islands/api/art/{asset} serves: the island page's collection
 * thumbnails, and what the server-composed scenes embed). First match wins:
 *   1. Flovatars of the islands' Flovatar collections (config flovatar_collections): their no-background SVG
 *   2. any other Core NFT: the image of its metadata JSON
 *   3. what this site draws itself for its Solana items, like the collection page (App\Chain\Solana\Art): Flovatars
 *      without a Flow twin (built on Solana: composed from their template attributes, no background), Flobots,
 *      Likees, Flobits (template art), and F.U.N.s (their items composed from the FUB's chain records)
 *   4. the image the RPC's DAS index (Helius) cached for the asset: third-party NFTs whose metadata host is gone
 * Cached an hour per asset; '' (no drawable art) only 10 minutes, so a source that comes back shows up soon.
 */
class AssetArt
{
    public function __construct(private Chain $chain) {}

    /** data: URI, '' when the asset has no drawable art, null when the chain could not be read (retry later). */
    public function dataUri(string $asset): ?string
    {
        if (! Decoder::isAddress($asset)) {
            return '';
        }
        $key = 'sol-islands:asset-art:'.$asset;
        $hit = Cache::get($key);
        if (is_string($hit)) {
            return $hit;
        }
        try {
            $a = $this->chain->asset($asset);
        } catch (Throwable $e) {
            return null;
        }
        $res = '';
        if ($a) {
            $coll = config('solana_islands.flovatar_collections')[$a['group'] ?? ''] ?? null;
            if ($coll && ($id = (int) ($a['attributes']['flow_id'] ?? 0)) > 0) {
                $res = self::svgUri($this->flovatarSvg($coll, $id));
            } else {
                $res = (string) ($this->metadataImage($a['uri']) ?? '');
            }
            foreach ([fn () => $this->siteArt($asset, $a), fn () => $this->dasImage($asset)] as $next) {
                if ($res !== '') {
                    break;
                }
                try {
                    $res = (string) ($next() ?? '');
                } catch (Throwable $e) {
                    report($e);
                    $res = '';
                }
            }
        }
        Cache::put($key, $res, $res !== '' ? 3600 : 600);

        return $res;
    }

    private static function svgUri(?string $svg): string
    {
        $svg = trim((string) $svg);

        return str_starts_with($svg, '<svg') && strlen($svg) < 3_000_000 ? 'data:image/svg+xml;base64,'.base64_encode($svg) : '';
    }

    /** Art this site draws for one of its Solana items (decoded Core asset $core), or null. */
    private function siteArt(string $asset, array $core): ?string
    {
        $item = ($core['groupKind'] ?? null) === 'collection'
            ? AssetData::shape($asset, (string) $core['group'], (string) $core['owner'], (string) $core['name'], (string) $core['uri'], (array) $core['attributes'], '', false)
            : null;
        if ($item) {
            $kind = $item['kind'];
            $program = $item['program'] ?? null;
            if ($kind === 'flobit') {
                $tid = (int) ($item['template_id'] ?? 0);
                if ($tid <= 0) {
                    return null;
                }
                $frag = trim((string) (Art::remoteTemplates($program) ? RemoteTemplates::templateSvg($tid) : TemplateSvgs::get($tid)));
                $uri = $frag === '' ? '' : self::svgUri(str_starts_with($frag, '<svg') ? $frag : config('flovatar.svgOpen').$frag.config('flovatar.svgClose'));
                $url = Art::templateImage($tid, $program);

                return $uri !== '' ? $uri : (preg_match('~^https?://~', $url) ? app(ResidentArt::class)->dataUri($url) : null);
            }
            if (! in_array($kind, ['flovatar', 'flobot', 'collectible'], true)) {
                return null;
            }
            // Flobits worn on Solana (attributes eq:<flobit> = <template>), by slot; a resident Flovatar has no background
            $slots = [];
            if ($kind !== 'collectible' && $item['equipped']) {
                $map = CategoryMap::load(null, $program ?? Addresses::program());
                foreach ($item['equipped'] as $templateId) {
                    $slots[$map->slot((int) $templateId) ?? 'other'] = ['template_id' => (int) $templateId];
                }
            }
            if ($kind === 'flovatar') {
                unset($slots['background']);
                $svg = (! Art::isExtra($program) ? Art::flovatarSvg($item['flow_id'], $slots, false) : null) ?? Art::composedSvg('flovatar', $item['attributes'], $slots, $program);
            } else {
                $svg = Art::composedSvg($kind, $item['attributes'], $slots, $program);
            }
            $uri = self::svgUri($svg);
            if ($uri !== '') {
                return $uri;
            }
            $url = Art::itemImage($kind, $item['flow_id'], false, true, null, $program);

            return preg_match('~^https?://~', $url) ? app(ResidentArt::class)->dataUri($url) : null;
        }
        // a F.U.N. (Core asset in a FUB's collection): its items composed in z order from the FUB's chain records
        $fun = CollectionData::funs([['asset' => $asset, 'name' => (string) $core['name'], 'collection' => $core['group'] ?? null]])[0] ?? null;
        if ($fun && preg_match('~[?&]h=([0-9a-f,]+)~', (string) ($fun['image'] ?? ''), $m)) {
            return self::svgUri(self::composeFun(explode(',', $m[1])));
        }

        return null;
    }

    /** Same markup as /fub-content/sol/compose.svg, for items that are on chain (public): null when none is known. */
    public static function composeFun(array $hashes): ?string
    {
        $parts = '';
        foreach (array_slice(array_values(array_filter($hashes, fn ($h) => preg_match('/^[0-9a-f]{64}$/', (string) $h))), 0, 16) as $i => $h) {
            $it = SolFubDraftItem::where('sha256', $h)->whereNotNull('chain_item_id')->get()
                ->first(fn (SolFubDraftItem $x) => $x->draft && $x->draft->status !== 'abandoned' && $x->draft->committed());
            if ($it) {
                $parts .= '<g id="fun-l'.$i.'">'.$it->svg.'</g>';
            }
        }

        return $parts !== '' ? FubPagesController::frame('', $parts) : null;
    }

    /** The image DAS cached for the asset (getAsset), fetched through ResidentArt (public hosts only); null without DAS. */
    private function dasImage(string $asset): ?string
    {
        $rpc = SolanaRpc::make();
        if (! $rpc->hasDas()) {
            return null;
        }
        try {
            $r = $rpc->call('getAsset', ['id' => $asset], 10);
        } catch (Throwable $e) {
            return null; // not indexed
        }
        $img = (string) ($r['content']['links']['image'] ?? '');
        if ($img === '') {
            foreach ((array) ($r['content']['files'] ?? []) as $f) {
                if (str_starts_with((string) ($f['mime'] ?? ''), 'image/') && ($f['uri'] ?? '') !== '') {
                    $img = (string) $f['uri'];
                    break;
                }
            }
        }

        return $img !== '' ? app(ResidentArt::class)->dataUri($img) : null;
    }

    private function flovatarSvg(array $coll, int $flowId): ?string
    {
        if ($coll['art'] === 'testnet') {
            [$lo, $hi] = config('solana_islands.test_flovatar_band');
            $id = $flowId > $lo && $flowId < $hi ? $flowId - $lo : $flowId; // TEST Flovatars borrow the art of testnet #k
            $base = (string) config('solana_islands.testnet_art');
            if ($base === '') {
                try {
                    $svg = (string) (Flovatar::where('flow_id', $id)->value('full_svg_no_bg') ?? '');

                    return str_starts_with(trim($svg), '<svg') ? trim($svg) : null;
                } catch (Throwable $e) {
                    return null;
                }
            }
            $url = $base.'/api/image/nobg/'.$id;
        } else {
            $url = str_replace('{id}', (string) $flowId, (string) $coll['art']);
        }
        try {
            $r = Http::timeout(15)->connectTimeout(5)->withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; FlovatarIslands/1.0; +https://flovatar.com)', 'Accept' => 'image/svg+xml'])->get($url);
            $body = trim((string) $r->body());

            return $r->successful() && str_starts_with($body, '<svg') && strlen($body) < 3_000_000 ? $body : null;
        } catch (Throwable $e) {
            return null;
        }
    }

    /** image of a Metaplex metadata JSON (public hosts only, via ResidentArt::dataUri). */
    private function metadataImage(string $uri): ?string
    {
        $uri = ResidentArt::httpUrl($uri);
        if ($uri === '' || ! ResidentArt::publicHost((string) parse_url($uri, PHP_URL_HOST))) {
            return null;
        }
        try {
            $j = Http::timeout(10)->connectTimeout(5)->withOptions(['allow_redirects' => false])->acceptJson()->get($uri)->json();
        } catch (Throwable $e) {
            return null;
        }
        $img = is_array($j) ? (string) ($j['image'] ?? '') : '';

        return $img !== '' ? app(ResidentArt::class)->dataUri($img) : null;
    }
}
