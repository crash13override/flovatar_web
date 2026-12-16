<?php

namespace App\Services\SolanaIslands;

use App\Models\Flovatar;
use App\Services\Islands\ResidentArt;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

/**
 * Art of a resident asset as a data: URI (what /islands/api/art/{asset} serves and what the server-composed scenes
 * embed): Flovatars = their no-background SVG (art source per collection, config flovatar_collections); any other Core
 * NFT = the image of its metadata JSON. Cached an hour per asset.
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
                $svg = $this->flovatarSvg($coll, $id);
                $res = $svg ? 'data:image/svg+xml;base64,'.base64_encode($svg) : '';
            } else {
                $res = (string) ($this->metadataImage($a['uri']) ?? '');
            }
        }
        Cache::put($key, $res, 3600);

        return $res;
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
