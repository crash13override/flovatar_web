<?php

namespace App\Jobs;

use App\Models\DustCollectible;
use App\Services\Flow\CollectibleSvgComposer;
use App\Services\Flow\FlowEventTypes;
use Illuminate\Support\Facades\DB;

/**
 * Re-reads DUST collectibles from mainnet with the indexer's own path (BaseJob::getCollectibleFlowMeta: on-chain
 * SVG, or light script + off-chain SVG when the on-chain build exceeds the script computation limit) and, when
 * asked, writes ONLY the dust_collectibles row of each id (same fields as the indexer + the verified holder as
 * flow_address). Not queued: used synchronously by `php artisan collectibles:resync`.
 */
class CollectibleResync extends BaseJob
{
    public function handle(): void {}

    /**
     * Holder candidates for a collectible: explicit address, the stored owner, the latest indexed Deposit `to`,
     * then the creator of the Created event. The first one whose collection holds the id on chain wins.
     *
     * @return array<int, array{address: string, source: string}>
     */
    public function ownerCandidates(int $id, ?string $address = null): array
    {
        $out = [];
        $add = function (?string $a, string $source) use (&$out) {
            if ($a && preg_match('/^0x[0-9a-f]{16}$/i', $a) && ! in_array(strtolower($a), array_column($out, 'address'), true)) {
                $out[] = ['address' => strtolower($a), 'source' => $source];
            }
        };
        $add($address, 'option');
        $add(DustCollectible::whereFlowId($id)->value('flow_address'), 'dust_collectibles');
        $a = FlowEventTypes::contractAddress();
        foreach (['Deposit' => 'to', 'Created' => 'address'] as $event => $field) {
            $meta = DB::table('events')->where('type', "A.$a.FlovatarDustCollectible.$event")
                ->whereRaw("CAST(JSON_EXTRACT(flow_metadata, '$.id') AS UNSIGNED) = ?", [$id])
                ->orderByDesc('block_id')->orderByDesc('event_index')->value('flow_metadata');
            $meta = $meta ? json_decode($meta, true) : null;
            $add($meta[$field] ?? null, "events.$event");
        }

        return $out;
    }

    /**
     * @return array{id: int, ok: bool, message: string, address?: string, address_source?: string, path?: string,
     *               before?: array<string, mixed>|null, after?: array<string, mixed>, written?: bool}
     */
    public function resync(int $id, ?string $address = null, bool $write = false): array
    {
        $candidates = $this->ownerCandidates($id, $address);
        if (! $candidates) {
            return ['id' => $id, 'ok' => false, 'message' => 'no holder address known (pass --address=0x...)'];
        }
        foreach ($candidates as $candidate) {
            $this->collectibleMetaSource = null;
            $meta = $this->getCollectibleFlowMeta($id, $candidate['address']);
            if (! $meta || (int) $meta['id'] !== $id) {
                continue;
            }
            $row = DustCollectible::whereFlowId($id)->first();
            $before = $row ? $this->summary($row->svg, $row->mint, $row->name, $row->flow_address, $row->dust_series_id) : null;
            $after = $this->summary($meta['svg'], $meta['mint'], $meta['name'] ?? null, $candidate['address'], $meta['series']);
            if (array_key_exists('background', $meta)) {
                // Psyche background (only when the connected contract has the feature): equipped Flobit id or null
                $before = $before === null ? null : $before + ['background' => $row->background['componentId'] ?? null];
                $after += ['background' => $meta['background']['componentId'] ?? null];
            }
            $result = ['id' => $id, 'ok' => true, 'address' => $candidate['address'], 'address_source' => $candidate['source'],
                'path' => $this->collectibleMetaSource ?? 'unknown', 'before' => $before, 'after' => $after, 'written' => false,
                'message' => $before === $after ? 'up to date' : ($row ? 'differs from dust_collectibles' : 'missing from dust_collectibles')];
            if ($write && $before !== $after) {
                $collectible = $this->syncCollectibleFromFlow($id, $meta);
                if (! $collectible) {
                    return ['ok' => false, 'message' => 'syncCollectibleFromFlow refused the chain data'] + $result;
                }
                if ($collectible->flow_address !== $candidate['address']) {
                    $collectible->update(['flow_address' => $candidate['address']]);
                }
                $result['written'] = true;
                info("collectibles:resync #$id written ({$result['path']}, holder {$candidate['address']}, svg {$after['svg_bytes']} bytes sha256 {$after['svg_sha256']})");
            }

            return $result;
        }

        return ['id' => $id, 'ok' => false, 'message' => 'not held on chain by '.implode(', ', array_column($candidates, 'address'))];
    }

    /** SVG built ON CHAIN by get_collectible.cdc (null when the script fails or the address does not hold it). */
    public function onChainSvg(int $id, string $address): ?string
    {
        $meta = $this->parseFlowResponse($this->getCollectibleFromChain($id, $address));

        return is_array($meta) && isset($meta['svg']) && is_string($meta['svg']) ? $meta['svg'] : null;
    }

    /** SVG composed OFF CHAIN from the light script's layers (null when the address does not hold it). */
    public function offChainSvg(int $id, string $address): ?string
    {
        $meta = $this->parseFlowResponse($this->getCollectibleLightFromChain($id, $address));
        if (! is_array($meta) || ! isset($meta['series'])) {
            return null;
        }

        $meta = $this->withCollectibleBackground($id, $meta);
        $bgSvg = ! empty($meta['background']['templateId']) ? $this->flovatarTemplateSvg((int) $meta['background']['templateId']) : null;

        return $this->composer()->compose((int) $meta['series'], $meta['layers'] ?? [], $bgSvg);
    }

    /** On-chain SVG of one template (get_collectible_template.cdc). */
    public function chainTemplateSvg(int $templateId): ?string
    {
        $template = $this->parseFlowResponse($this->getCollectibleTemplateFromChain($templateId));

        return is_array($template) && isset($template['svg']) && is_string($template['svg']) ? $template['svg'] : null;
    }

    public function composer(): CollectibleSvgComposer
    {
        return $this->collectibleSvgComposer();
    }

    /**
     * @return array{svg_bytes: int, svg_sha256: string|null, mint: int|null, name: string|null, owner: string|null, series: int|null}
     */
    private function summary(?string $svg, $mint, $name, $owner, $series): array
    {
        return ['svg_bytes' => strlen((string) $svg), 'svg_sha256' => $svg === null ? null : hash('sha256', $svg),
            'mint' => $mint === null ? null : (int) $mint, 'name' => ($name === '' ? null : $name),
            'owner' => $owner ? strtolower($owner) : null, 'series' => $series === null ? null : (int) $series];
    }
}
