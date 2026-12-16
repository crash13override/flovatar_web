<?php

namespace App\Http\Controllers;

use App\Models\Flovatar;
use App\Models\FlovatarComponent;
use App\Models\FlovatarTemplate;
use App\Models\Pack;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Cache;

class HomeController extends Controller
{
    public function __invoke()
    {
        if (\App\Support\SiteV2::active()) {
            return $this->v2();
        }

        $flovatars = Cache::remember('db-flovatars-latest-20-no-bg-v2', now()->addMinutes(1), function() {
            $fotw = [
                3980,
                629,
                4927,
                5020,
                4666,
                638,
                4332,
                5518,
                5370,
                741,
                4552,
                927,
                5370,
                5518
            ];
            $flovatars = Flovatar::whereIn('flow_id', $fotw)->get()->makeHidden(['svg', 'full_svg', 'full_svg_no_bg', 'flow_metadata']);
            // Pick random ids first: ORDER BY RAND() over full rows (large svg/json columns) takes ~25 s.
            $randomIds = Flovatar::inRandomOrder()->take(10)->pluck('id');
            $randFlovatars = Flovatar::whereIn('id', $randomIds)->get()->makeHidden(['svg', 'full_svg', 'full_svg_no_bg', 'flow_metadata']);
            return $flovatars->concat($randFlovatars);
        });

        return view('home')->with(['flovatars' => $flovatars, 'templates' => []]);
    }

    /**
     * Site v2 homepage (SITE_V2_MODE): the stage line-up + community wall. On the Solana host (App\Support\Chain,
     * SOLANA_HOME_V2) the same page leads with the Portal; its cache entries are kept apart per chain (Chain::cacheKey).
     */
    private function v2()
    {
        $picks = Cache::remember(\App\Support\Chain::cacheKey('home-v2-picks-v3'), now()->addMinutes(10), fn () => self::v2Picks());
        $lineup = self::v2Lineup($picks);

        return view('home-v2')->with(['picks' => $picks, 'lineup' => $lineup]);
    }

    /**
     * Flovatars of the homepage, in order: the configured Flovatars of the Week (config/site_v2.php, the real past
     * picks), then the extra community picks. Ids that don't exist here are skipped; when the list comes up short
     * (testnet only has ids 1-10) it is filled with existing Flovatars, lowest id first. Public data only.
     *
     * @return array<int, array{id:int, name:string, named:bool, owner:string, fotw:bool, legend:?string, tag:string, svg:string, thumb:string}>
     */
    public static function v2Picks(): array
    {
        $legends = [];
        foreach ((array) config('site_v2.legends', []) as $id => $name) {
            if ((int) $id > 0 && trim((string) $name) !== '') {
                $legends[(int) $id] = trim((string) $name);
            }
        }
        $fotwAll = array_map('intval', (array) config('site_v2.fotw', []));
        $fotw = array_values(array_diff($fotwAll, array_keys($legends)));
        $community = array_values(array_diff(array_map('intval', (array) config('site_v2.community', [])), $fotw, array_keys($legends)));
        $max = max(1, (int) config('site_v2.wall', 24));
        $want = array_slice(array_merge(array_keys($legends), $fotw, $community), 0, $max);
        $cols = ['id', 'flow_id', 'name', 'flow_address'];
        // Solana host (Luca 16 Dec): the same Flovatars as flovatar.com, from the Flow mainnet catalog
        // (SOLANA_CHAIN_FLOW_SCHEMA), never this DB's testnet Flovatars that share the ids; art through this host
        $mainnet = self::flowMainnetPicks();
        $table = fn () => $mainnet ? \Illuminate\Support\Facades\DB::table(\App\Chain\FlowCatalog::table('flovatars')) : Flovatar::query();

        $found = $want ? $table()->whereIn('flow_id', $want)->get($cols)->keyBy('flow_id') : collect();
        $rows = [];
        foreach ($want as $id) {
            if ($found->has($id)) {
                $rows[] = $found->get($id);
            }
        }
        if (count($rows) < $max) {
            $blocked = array_map('strtolower', (array) config('flovatar.blockedAddresses', []));
            $fill = $table()->whereNotNull('flow_id')->whereNotNull('flow_address')
                ->when($rows, fn ($q) => $q->whereNotIn('flow_id', array_map(fn ($r) => (int) $r->flow_id, $rows)))
                ->when($blocked, fn ($q) => $q->whereNotIn('flow_address', $blocked))
                ->orderBy('flow_id')->limit($max - count($rows))->get($cols);
            foreach ($fill as $row) {
                $rows[] = $row;
            }
        }

        $picks = [];
        foreach ($rows as $row) {
            $id = (int) $row->flow_id;
            $name = trim((string) $row->name);
            $named = $name !== '' && ! preg_match('/^flovatar\s*#?\s*\d+$/i', $name);
            $address = strtolower((string) $row->flow_address);
            $legend = $legends[$id] ?? null;
            $isFotw = in_array($id, $fotwAll, true); // a legend that was a Flovatar of the Week keeps its star
            $picks[] = [
                'id' => $id,
                'name' => $named ? $name : 'Flovatar #'.$id,
                'named' => $named,
                'owner' => $legend !== null ? '@'.$legend : ($address !== '' ? substr($address, 0, 6).'…' : ''),
                'fotw' => $isFotw,
                'legend' => $legend,
                'tag' => $legend !== null ? 'Discord legend' : ($isFotw ? 'Flovatar of the Week' : 'Community pick'),
                // layered SVG for the stage (same origin, also through the headless Worker: /api/* is proxied); Solana
                // host: the Flow mainnet art through this host (sol/image/flow-nobg, the stage reads the SVG's layers)
                'svg' => $mainnet ? '/sol/image/flow-nobg/'.$id.'.svg' : '/api/image/nobg/'.$id,
                // static bitmap for the rail / wall when a render exists (R2), else the SVG
                'thumb' => $mainnet ? '/sol/image/flow-nobg/'.$id.'.svg' : (\App\Support\ItemImages::url('flovatar', $id, 'nobg.png') ?: '/api/image/nobg/'.$id),
            ];
        }

        return $picks;
    }

    /** The homepage picks come from the Flow mainnet catalog: Solana host with a Flow schema and an art host. */
    public static function flowMainnetPicks(): bool
    {
        return \App\Support\Chain::isSolana() && \App\Chain\FlowCatalog::schema() !== '' && \App\Chain\Solana\Art::host() !== '';
    }

    /**
     * Indexes (into the picks) of the line-up rail: the Discord legends, then the Flovatars of the Week, or the first
     * picks when there are none.
     */
    public static function v2Lineup(array $picks): array
    {
        $size = max(1, (int) config('site_v2.lineup', 22));
        $idx = array_merge(
            array_keys(array_filter($picks, fn ($p) => ! empty($p['legend']))),
            array_keys(array_filter($picks, fn ($p) => $p['fotw'] && empty($p['legend'])))
        );
        if (! $idx) {
            $idx = array_keys($picks);
        }

        return array_slice(array_values($idx), 0, $size);
    }
}
