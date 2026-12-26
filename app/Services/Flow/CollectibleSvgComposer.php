<?php

namespace App\Services\Flow;

use App\Models\DustSeries;
use App\Models\DustTemplate;
use Closure;
use RuntimeException;

/**
 * Builds a DUST collectible SVG off-chain, byte for byte like FlovatarDustCollectible.NFT.getSvg() on mainnet:
 *
 *   layersArr = one "" per key of series.layers
 *   for each (k, templateId) in nft.layers where templateId != nil: layersArr[k - 1] = template(templateId).svg
 *   svg = series.svgPrefix + join(layersArr) + series.svgSuffix
 *
 * No colours or string replacements are applied by the contract. Series and template data come from
 * dust_series / dust_templates (copies of the on-chain data written by the indexer), with optional loaders for the
 * on-chain values when a row is missing. Used when the on-chain getCollectible script exceeds the access-node
 * computation limit (heavy templates), see cadence/scripts/get_collectible_light.cdc.
 */
class CollectibleSvgComposer
{
    /** @var array<int, array{prefix: string, suffix: string, layerCount: int}> */
    private array $series = [];

    /** @var array<int, string> */
    private array $templates = [];

    /** @var array<string, int> */
    public array $sources = ['db' => 0, 'chain' => 0];

    /**
     * @param  Closure(int): ?array{svgPrefix: string, svgSuffix: string, layers: array<mixed>}|null  $chainSeries
     * @param  Closure(int): ?string|null  $chainTemplateSvg
     */
    public function __construct(private ?Closure $chainSeries = null, private ?Closure $chainTemplateSvg = null) {}

    /**
     * @param  array<int|string, mixed>  $layers  layer number => template id (int|string), JSON-Cadence {type, value}
     *                                            (object or array) or null for an empty layer
     */
    public function compose(int $seriesFlowId, iterable $layers, ?string $backgroundSvg = null): string
    {
        $series = $this->series($seriesFlowId);
        $parts = array_fill(0, $series['layerCount'], '');
        foreach ($layers as $layer => $value) {
            $templateId = self::templateId($value);
            if ($templateId === null) {
                continue;
            }
            $index = (int) $layer - 1;
            if ($index < 0 || $index >= $series['layerCount']) {
                // the contract panics here (array index out of bounds), so there is no on-chain SVG to match
                throw new RuntimeException("Collectible layer $layer is outside series $seriesFlowId ({$series['layerCount']} layers)");
            }
            $parts[$index] = $this->templateSvg($templateId);
        }
        // Psyche background (contract update 2026-12): an equipped Flovatar background Flobit takes the slot of
        // layer FlovatarDustCollectible.getBackgroundLayer() = 1, i.e. it is drawn first, behind every layer
        // (getSvg: layersArr[0] = FlovatarComponentTemplate svg ?? "").
        if ($backgroundSvg !== null && $series['layerCount'] > 0) {
            $parts[0] = $backgroundSvg;
        }

        return $series['prefix'].implode('', $parts).$series['suffix'];
    }

    /**
     * Template id of one entry of FlovatarDustCollectibleData.layers as parsed by BaseJob::parseFlowFields
     * ({type: UInt64, value: "63"}) or stored in flow_metadata (['type' => 'UInt64', 'value' => '63']).
     */
    public static function templateId(mixed $value): ?int
    {
        if (is_object($value)) {
            $value = $value->value ?? null;
        } elseif (is_array($value)) {
            $value = $value['value'] ?? null;
        }
        if ($value === null || $value === '') {
            return null;
        }

        return (int) $value;
    }

    /**
     * @return array{prefix: string, suffix: string, layerCount: int}
     */
    private function series(int $flowId): array
    {
        if (isset($this->series[$flowId])) {
            return $this->series[$flowId];
        }
        $row = DustSeries::whereFlowId($flowId)->first();
        if ($row && $row->svg_prefix !== null && $row->svg_suffix !== null && $row->layers && count($row->layers) > 0) {
            $this->sources['db']++;

            return $this->series[$flowId] = ['prefix' => $row->svg_prefix, 'suffix' => $row->svg_suffix, 'layerCount' => count($row->layers)];
        }
        $chain = $this->chainSeries ? ($this->chainSeries)($flowId) : null;
        if (! $chain || ! isset($chain['svgPrefix'], $chain['svgSuffix'], $chain['layers'])) {
            throw new RuntimeException("Collectible series $flowId not found in dust_series nor on chain");
        }
        $this->sources['chain']++;

        return $this->series[$flowId] = ['prefix' => $chain['svgPrefix'], 'suffix' => $chain['svgSuffix'], 'layerCount' => count($chain['layers'])];
    }

    private function templateSvg(int $flowId): string
    {
        if (isset($this->templates[$flowId])) {
            return $this->templates[$flowId];
        }
        $svg = DustTemplate::whereFlowId($flowId)->value('svg');
        if ($svg !== null) {
            $this->sources['db']++;

            return $this->templates[$flowId] = $svg;
        }
        $svg = $this->chainTemplateSvg ? ($this->chainTemplateSvg)($flowId) : null;
        if ($svg === null) {
            // the contract force-unwraps the template svg (panic), so never store a partial SVG
            throw new RuntimeException("Collectible template $flowId not found in dust_templates nor on chain");
        }
        $this->sources['chain']++;

        return $this->templates[$flowId] = $svg;
    }
}
