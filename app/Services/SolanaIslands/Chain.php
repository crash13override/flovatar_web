<?php

namespace App\Services\SolanaIslands;

use Illuminate\Support\Facades\Cache;
use InvalidArgumentException;

/**
 * Reads the islands program + Metaplex Core assets from Solana (server side, keyed RPC) and shapes them for the pages:
 * program config in the Flow builder's config shape (resources/js/islands/compose.mjs), templates, islands with their
 * owners, one island with re-checked residents, and what a wallet holds (TerraKits, Flovatars, other NFTs, islands).
 * Short caches only: the chain is the source of truth (no indexer, no DB writes).
 */
class Chain
{
    public function __construct(private Rpc $rpc) {}

    public function program(): string
    {
        return (string) config('solana_islands.program');
    }

    public function configAddress(): string
    {
        return Pda::find(['config'], $this->program())[0];
    }

    /** Decoded IslandConfig (cached 30 s). */
    public function rawConfig(bool $fresh = false): array
    {
        $key = 'sol-islands:config:'.$this->program();
        if ($fresh) {
            Cache::forget($key);
        }

        return Cache::remember($key, 30, function () {
            $acc = $this->rpc->accounts([$this->configAddress()])[$this->configAddress()] ?? null;
            if (! $acc || $acc['owner'] !== $this->program()) {
                throw new InvalidArgumentException('islands config not found');
            }

            return Decoder::config($acc['data']);
        });
    }

    /** On-chain templates by id (cached 60 s). */
    public function templates(): array
    {
        return Cache::remember('sol-islands:templates:'.$this->program(), 60, function () {
            $out = [];
            foreach ($this->rpc->programAccounts($this->program(), [['dataSize' => 105], ['memcmp' => ['offset' => 0, 'bytes' => Decoder::b58encode(pack('C*', ...Decoder::DISC_TEMPLATE))]]]) as $addr => $d) {
                try {
                    $t = Decoder::template($d);
                    $out[$t['id']] = $t;
                } catch (InvalidArgumentException) {
                    continue;
                }
            }
            ksort($out);

            return $out;
        });
    }

    /**
     * The page config: the Flow builder's shape (sceneOrder, svgOpen, layers{required, allowed}, sharedLayers,
     * mutableLayers, tintRarities, budget, premium, capacity, templates[]) built from the Solana config + templates,
     * with the art metadata (anchors, screen) from Art. Only enabled templates whose art is available are listed.
     */
    public function pageConfig(Art $art): array
    {
        $c = $this->rawConfig();
        $layers = [];
        foreach (Decoder::LAYERS as $i => $name) {
            if ($name === 'reserved') {
                continue;
            }
            $layers[$name] = ['required' => Decoder::rarities($c['layerRequired'][$i]), 'allowed' => Decoder::rarities($c['layerAllowed'][$i])];
        }
        $templates = [];
        foreach ($this->templates() as $id => $t) {
            if (! $t['enabled']) {
                continue;
            }
            $row = $this->templateEntry($id, $t, $art);
            if ($row) {
                $templates[] = $row;
            }
        }
        $byR = fn (array $v) => array_combine(Decoder::RARITIES, array_slice($v, 0, 3));

        return [
            'program' => $this->program(),
            'cluster' => (string) config('solana_islands.cluster'),
            'config' => $this->configAddress(),
            'paused' => $c['paused'],
            'pausedFlags' => ['all' => (bool) ($c['paused'] & 1), 'terraform' => (bool) ($c['paused'] & 2), 'residents' => (bool) ($c['paused'] & 4),
                'edit' => (bool) ($c['paused'] & 8), 'setlayer' => (bool) ($c['paused'] & 16)],
            'voucherCollection' => $c['voucherCollection'],
            'flovatarProgram' => $c['flovatarProgram'],
            'deedTemplates' => $byR($c['deedTemplates']),
            'islandCollection' => $c['islandCollection'],
            'designationPrefix' => $c['designationPrefix'],
            'totalSupply' => $c['totalSupply'],
            'svgOpen' => (string) config('solana_islands.svg_open'),
            'sceneOrder' => config('solana_islands.scene_order'),
            'layers' => $layers,
            'sharedLayers' => Decoder::layerNames($c['sharedLayers']),
            'mutableLayers' => Decoder::layerNames($c['mutableLayers']),
            'tintRarities' => Decoder::rarities($c['tintRarities']),
            'budget' => $byR($c['sceneBudget']),
            'premium' => $byR(array_map(fn ($n, $cap) => min($n, $cap), $c['premiumSlots'], Decoder::CAPACITY)),
            'capacity' => $byR(Decoder::CAPACITY),
            'premiumCollections' => array_values(array_map(fn ($r) => $r['collection'], array_filter($c['rules'], fn ($r) => $r['list'] === 0 && $r['allowed']))),
            'residentPolicyOpen' => ($c['policies'][1] ?? 0) === 1,
            'nameMax' => $c['nameMax'],
            'tierScale' => config('solana_islands.tier_scale'),
            'templates' => $templates,
        ];
    }

    /** One template in the page-config shape (null when its art is missing or doesn't match the chain). */
    public function templateEntry(int $id, array $t, Art $art): ?array
    {
        $a = $art->info($id, $t);
        if (! $a) {
            return null;
        }

        return ['id' => $id, 'layer' => $t['layer'], 'rarity' => $t['rarity'], 'enabled' => (bool) $t['enabled'], 'name' => $a['name'],
            'description' => $a['description'], 'svgLength' => $a['svgLength'], 'svgFrontLength' => $a['svgFrontLength'],
            'usage' => $t['usage'], 'anchors' => (object) $a['anchors'], 'screen' => $a['screen'],
            'metadata' => (object) (['animated' => $a['animated']] + (($a['builder'] ?? null) === false ? ['builder' => false] : []))];
    }

    /**
     * The templates an island is made of, enabled or not: the page config lists only enabled ones (what the builder may
     * offer), but an island keeps a template that was disabled later (retired / superseded art), and its page still needs
     * that template's name, anchors and display screen.
     */
    public function islandTemplates(array $island, Art $art): array
    {
        $all = $this->templates();
        $out = [];
        foreach ((array) $island['layers'] as $id) {
            $id = (int) $id;
            if ($id && isset($all[$id]) && ! isset($out[$id]) && ($row = $this->templateEntry($id, $all[$id], $art))) {
                $out[$id] = $row;
            }
        }

        return array_values($out);
    }

    /** Every island: state + current owner of its asset (cached 10 s). */
    public function islands(bool $fresh = false): array
    {
        $key = 'sol-islands:islands:'.$this->program();
        if ($fresh) {
            Cache::forget($key);
        }

        return Cache::remember($key, 10, function () {
            $states = [];
            foreach ($this->rpc->programAccounts($this->program(), [['memcmp' => ['offset' => 0, 'bytes' => Decoder::b58encode(pack('C*', ...Decoder::DISC_STATE))]]]) as $addr => $d) {
                try {
                    $s = Decoder::islandState($d);
                    $s['state'] = $addr;
                    $states[] = $s;
                } catch (InvalidArgumentException) {
                    continue;
                }
            }
            $assets = $this->rpc->accounts(array_column($states, 'asset'));
            foreach ($states as &$s) {
                $a = $assets[$s['asset']] ?? null;
                $core = $a && $a['owner'] === Decoder::MPL_CORE ? Decoder::coreAsset($a['data']) : null;
                $s['owner'] = $core['owner'] ?? null; // null = burned
                $s['assetName'] = $core['name'] ?? null;
            }
            unset($s);
            usort($states, fn ($a, $b) => $a['serial'] <=> $b['serial']);

            return $states;
        });
    }

    public function island(int $serial, bool $fresh = false): ?array
    {
        foreach ($this->islands($fresh) as $s) {
            if ($s['serial'] === $serial) {
                return $s;
            }
        }

        return null;
    }

    /** Residents of an island with their CURRENT status (never trusted from the stored list) and art hints. */
    public function residents(array $island, ?array $accs = null): array
    {
        if (! $island['residents']) {
            return [];
        }
        $cfg = $this->rawConfig();
        $accs ??= $this->rpc->accounts(array_column($island['residents'], 'asset'));
        $out = [];
        foreach ($island['residents'] as $r) {
            $a = $accs[$r['asset']] ?? null;
            $info = $a && $a['owner'] === Decoder::MPL_CORE ? Decoder::coreAsset($a['data']) : null;
            $status = $island['owner'] ? Decoder::residentStatus($cfg, $island, $island['owner'], $r, $info) : 'island-owner-changed';
            $out[] = $r + ['status' => $status, 'valid' => $status === 'valid', 'name' => $info['name'] ?? null,
                'collection' => $info['group'] ?? null, 'flowId' => isset($info['attributes']['flow_id']) ? (string) $info['attributes']['flow_id'] : null,
                'family' => $info ? $this->familyOf($info) : null];
        }

        return $out;
    }

    /** Residents (live status) of many islands with one batched account read: [serial => Chain::residents()]. */
    public function residentsOfMany(array $islands): array
    {
        $assets = [];
        foreach ($islands as $s) {
            foreach ($s['residents'] as $r) {
                $assets[] = $r['asset'];
            }
        }
        $accs = $assets ? $this->rpc->accounts($assets) : [];
        $out = [];
        foreach ($islands as $s) {
            $out[$s['serial']] = $this->residents($s, $accs);
        }

        return $out;
    }

    /** 'Flovatar' when the asset is in one of the configured Flovatar collections. */
    public function familyOf(array $core): ?string
    {
        return isset(config('solana_islands.flovatar_collections')[$core['group'] ?? '']) ? 'Flovatar' : null;
    }

    /**
     * What an address holds: TerraKits (by rarity), Flovatars, islands, other Core NFTs (standard resident candidates);
     * $all = also the non-Core NFTs (nonCoreNfts: the island page's collection box lists them greyed out).
     */
    public function wallet(string $owner, bool $all = false): array
    {
        if (! Decoder::isAddress($owner)) {
            throw new InvalidArgumentException('bad address');
        }
        $cfg = $this->rawConfig();
        $rarityOf = array_flip(array_map('strval', $cfg['deedTemplates']));
        $testMin = (int) config('solana_islands.test_voucher_min');
        $flovatarColls = config('solana_islands.flovatar_collections');
        $band = config('solana_islands.test_flovatar_band');
        $out = ['address' => $owner, 'terrakits' => [], 'flovatars' => [], 'islands' => [], 'others' => []];
        $rows = $this->rpc->programAccounts(Decoder::MPL_CORE, [['memcmp' => ['offset' => 1, 'bytes' => $owner]]]);
        foreach ($rows as $addr => $d) {
            $a = Decoder::coreAsset($d);
            if (! $a || $a['owner'] !== $owner) {
                continue;
            }
            $group = $a['group'];
            $flowId = (string) ($a['attributes']['flow_id'] ?? '');
            if ($group === $cfg['voucherCollection'] && isset($rarityOf[(string) ($a['attributes']['template_id'] ?? '')])) {
                $out['terrakits'][] = ['asset' => $addr, 'flowId' => $flowId, 'rarity' => Decoder::RARITIES[$rarityOf[(string) $a['attributes']['template_id']]],
                    'templateId' => (int) $a['attributes']['template_id'], 'test' => $flowId !== '' && (float) $flowId >= $testMin, 'name' => $a['name'],
                    'standard' => Decoder::typeAllowed($cfg, 1, $group)];
            } elseif (isset($flovatarColls[$group])) {
                $out['flovatars'][] = ['asset' => $addr, 'flowId' => $flowId, 'name' => $a['name'], 'collection' => $group,
                    'label' => $flovatarColls[$group]['label'], 'premium' => Decoder::typeAllowed($cfg, 0, $group),
                    'test' => $flowId !== '' && (int) $flowId > $band[0] && (int) $flowId < $band[1]];
            } elseif ($group === $cfg['islandCollection']) {
                $out['islands'][] = ['asset' => $addr, 'name' => $a['name']];
            } elseif (count($out['others']) < 300) {
                $out['others'][] = ['asset' => $addr, 'name' => $a['name'], 'collection' => $group, 'flowId' => $flowId,
                    'standard' => Decoder::typeAllowed($cfg, 1, $group)];
            }
        }
        $num = fn ($x) => (float) ($x['flowId'] ?: 0);
        usort($out['terrakits'], fn ($a, $b) => [array_search($a['rarity'], Decoder::RARITIES), $num($a)] <=> [array_search($b['rarity'], Decoder::RARITIES), $num($b)]);
        usort($out['flovatars'], fn ($a, $b) => [$a['collection'] !== 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', $num($a)] <=> [$b['collection'] !== 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', $num($b)]);
        usort($out['others'], fn ($a, $b) => strnatcmp($a['name'], $b['name']));
        $mine = array_flip(array_column($out['islands'], 'asset'));
        // islands are NFTs too: another island of the wallet may live on this one (standard list of the program rules)
        $islandStd = Decoder::typeAllowed($cfg, 1, $cfg['islandCollection']);
        $out['islands'] = array_values(array_map(fn ($s) => self::card($s, $cfg['designationPrefix']) + ['standard' => $islandStd],
            array_filter($this->islands(true), fn ($s) => isset($mine[$s['asset']]))));
        $out['balance'] = (int) (($this->rpc->call('getBalance', [$owner, ['commitment' => 'confirmed']])['value'] ?? 0));
        $out['nonCore'] = $all ? $this->nonCoreNfts($owner) : [];

        return $out;
    }

    /**
     * NFTs of the wallet that are not Metaplex Core assets (Token Metadata / pNFT, compressed), from the RPC's DAS index
     * (Helius): the page lists them greyed out with the reason, because the island page places Core assets only (the
     * program also reads SPL NFTs, the page and the resident checks don't yet; compressed NFTs have no account to read).
     * [] when the RPC has no DAS. Cached 60 s.
     */
    public function nonCoreNfts(string $owner): array
    {
        $rpc = \App\Chain\Solana\SolanaRpc::make();
        if (! $rpc->hasDas()) {
            return [];
        }
        try {
            return Cache::remember('sol-islands:noncore:'.$owner, 60, function () use ($owner, $rpc) {
                $out = [];
                for ($page = 1; $page <= 3; $page++) {
                    $r = $rpc->call('getAssetsByOwner', ['ownerAddress' => $owner, 'page' => $page, 'limit' => 1000,
                        'displayOptions' => ['showFungible' => false]], 10);
                    $items = (array) ($r['items'] ?? []);
                    foreach ($items as $it) {
                        $iface = (string) ($it['interface'] ?? '');
                        $compressed = (bool) ($it['compression']['compressed'] ?? false);
                        if ($iface === 'MplCoreAsset' || $iface === 'MplCoreCollection' || ($it['burnt'] ?? false)) {
                            continue;
                        }
                        if (! $compressed && ! in_array($iface, ['V1_NFT', 'V2_NFT', 'LEGACY_NFT', 'ProgrammableNFT'], true)) {
                            continue; // fungible / print editions / unknown
                        }
                        $grp = null;
                        foreach ((array) ($it['grouping'] ?? []) as $g) {
                            if (($g['group_key'] ?? '') === 'collection') {
                                $grp = (string) $g['group_value'];
                            }
                        }
                        $out[] = ['asset' => (string) ($it['id'] ?? ''), 'name' => mb_substr((string) ($it['content']['metadata']['name'] ?? ''), 0, 64),
                            'collection' => $grp, 'kind' => $compressed ? 'compressed' : 'spl',
                            'image' => (string) ($it['content']['links']['image'] ?? '')];
                        if (count($out) >= 300) {
                            return $out;
                        }
                    }
                    if (count($items) < 1000) {
                        break;
                    }
                }

                return $out;
            });
        } catch (\Throwable $e) {
            return [];
        }
    }

    /** One Core asset (for the art endpoints). */
    public function asset(string $address): ?array
    {
        $a = $this->rpc->accounts([$address])[$address] ?? null;

        return $a && $a['owner'] === Decoder::MPL_CORE ? Decoder::coreAsset($a['data']) : null;
    }

    public static function designation(string $prefix, int $serial): string
    {
        return $prefix.str_pad((string) $serial, 4, '0', STR_PAD_LEFT);
    }

    /** List card of an island. */
    public static function card(array $s, string $prefix): array
    {
        return ['serial' => $s['serial'], 'designation' => self::designation($prefix, $s['serial']), 'name' => $s['name'], 'rarity' => $s['rarity'],
            'asset' => $s['asset'], 'owner' => $s['owner'], 'layers' => (object) $s['layers'], 'tint' => $s['tint'],
            'residents' => count($s['residents']), 'fused' => $s['deedCount'] === 5, 'terraformedAt' => $s['terraformedAt']];
    }
}
