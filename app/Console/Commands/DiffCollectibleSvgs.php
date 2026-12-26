<?php

namespace App\Console\Commands;

use App\Jobs\CollectibleResync;
use App\Models\DustCollectible;
use App\Models\DustTemplate;
use App\Services\Flow\CollectibleSvgComposer;
use App\Support\PsycheBackground;
use Illuminate\Console\Command;

/**
 * Read-only proof that the off-chain collectible SVG (CollectibleSvgComposer) is byte-identical to the on-chain
 * FlovatarDustCollectible.getCollectible svg. Never writes.
 *   --templates : dust_templates.svg vs on-chain template svg (every template)
 *   --db        : composition from flow_metadata.layers vs dust_collectibles.svg (every row, no chain calls)
 *   ids / --random=N : live chain getCollectible svg vs light script + composition (needs a holder in the DB)
 */
class DiffCollectibleSvgs extends Command
{
    protected $signature = 'collectibles:svg-diff {ids?* : collectible flow ids (live chain check)}
        {--random=0 : also check N random indexed collectibles live}
        {--templates : compare every dust_templates.svg with the on-chain template}
        {--db : compare every dust_collectibles.svg with the composition from its stored layers}';

    protected $description = 'Read-only: prove the off-chain collectible SVG composition matches the on-chain SVG';

    public function handle(): int
    {
        $job = app(CollectibleResync::class);
        $bad = 0;

        if ($this->option('templates')) {
            $n = 0;
            foreach (DustTemplate::whereNotNull('flow_id')->orderBy('flow_id')->get(['flow_id', 'svg']) as $t) {
                $n++;
                $chain = $job->chainTemplateSvg((int) $t->flow_id);
                if ($chain !== $t->svg) {
                    $bad++;
                    $this->error("template #{$t->flow_id}: dust_templates.svg differs from chain (".strlen((string) $t->svg).' vs '.strlen((string) $chain).' bytes)');
                }
            }
            $this->info("templates: $n compared with chain");
        }

        if ($this->option('db')) {
            $composer = new CollectibleSvgComposer;
            $n = $same = 0;
            DustCollectible::orderBy('flow_id')->chunk(100, function ($rows) use ($composer, &$n, &$same, &$bad) {
                foreach ($rows as $c) {
                    $n++;
                    $meta = $c->flow_metadata;
                    try {
                        // Psyche background: the equipped Flovatar background takes the first slot (getSvg)
                        $bg = PsycheBackground::fromMetadata($meta);
                        $svg = $composer->compose((int) ($meta['series'] ?? $c->dust_series_id), $meta['layers'] ?? [],
                            $bg ? PsycheBackground::templateSvg($bg['templateId']) : null);
                    } catch (\RuntimeException $e) {
                        $svg = null;
                    }
                    if ($svg === $c->svg) {
                        $same++;
                    } else {
                        $bad++;
                        $this->error("#{$c->flow_id}: composed svg differs from dust_collectibles.svg");
                    }
                }
            });
            $this->info("db: $same / $n dust_collectibles.svg byte-identical to the composition");
        }

        $ids = array_map('intval', $this->argument('ids'));
        if ((int) $this->option('random') > 0) {
            $ids = array_merge($ids, DustCollectible::whereNotNull('flow_address')->inRandomOrder()->limit((int) $this->option('random'))->pluck('flow_id')->all());
        }
        $same = $heavy = $different = 0;
        foreach (array_unique($ids) as $id) {
            $owner = DustCollectible::whereFlowId($id)->value('flow_address') ?: ($job->ownerCandidates($id)[0]['address'] ?? null);
            if (! $owner) {
                $this->warn("#$id: no holder known");

                continue;
            }
            $off = $job->offChainSvg($id, $owner);
            $on = $job->onChainSvg($id, $owner);
            $sha = $off === null ? '-' : hash('sha256', $off);
            if ($on === null) {
                $heavy++;
                $this->warn("#$id: on-chain getCollectible failed (computation limit?) | off-chain ".strlen((string) $off)." bytes sha256 {$sha}");
            } elseif ($on === $off) {
                $same++;
                $this->info("#$id: byte-identical (".strlen($on)." bytes, sha256 {$sha})");
            } else {
                $bad++;
                $different++;
                $this->error("#$id: DIFFERENT on-chain ".strlen($on).' vs off-chain '.strlen((string) $off).' bytes');
            }
        }
        if ($ids) {
            $this->info("live: $same byte-identical, $different different, $heavy not readable on chain");
        }

        return $bad ? self::FAILURE : self::SUCCESS;
    }
}
