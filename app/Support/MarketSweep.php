<?php

namespace App\Support;

use App\Models\Flovatar;
use App\Models\FlovatarComponent;
use App\Models\FlovatarTemplate;
use App\Models\SaleOffer;

/**
 * Marketplace sweep ("buy up to N, max X FLOW each"): the cheapest open FLOW listings of Flobits or Flovatars that
 * match the filters, for GET /api/v2/marketplace/sweep. Indexer data only: the browser re-checks every candidate on
 * chain (marketplace-cart-check.script.js) right before it builds the bulk-buy transaction, so this list returns more
 * candidates than asked (count x 2 + 20, at most MAX_ROWS) to cover listings that went stale in the meantime.
 * Same hiding rules as the marketplace list: blocklisted sellers / flagged items, Portal-crossed items, Dapper and
 * ĐUST rows never show.
 */
class MarketSweep
{
    public const MAX_COUNT = 100;

    public const MAX_ROWS = 250;

    /** Flobit layers (the Upgrader inputs). */
    public const LAYERS = ['accessory', 'background', 'eyeglasses', 'hat'];

    /** Component categories that are not Flobits (own marketplace filters; a "Flobit" sweep never picks them). */
    public const NOT_FLOBITS = ['boost', 'spark', 'land', 'flobotkit', 'fub'];

    public const RARITIES = ['common', 'rare', 'epic', 'legendary'];

    /** Query string -> clean params (unknown values dropped). */
    public static function params(array $q): array
    {
        $kind = ($q['kind'] ?? 'flobit') === 'flovatar' ? 'flovatar' : 'flobit';
        $count = max(1, min(self::MAX_COUNT, (int) ($q['count'] ?? 10)));
        $max = isset($q['maxprice']) && is_numeric($q['maxprice']) && (float) $q['maxprice'] > 0 ? (float) $q['maxprice'] : null;
        $rarity = in_array($q['rarity'] ?? '', self::RARITIES, true) ? $q['rarity'] : null;
        $category = isset($q['category']) && preg_match('/^[a-z]{1,32}$/', (string) $q['category']) ? (string) $q['category'] : null;
        $template = isset($q['templateid']) && ctype_digit((string) $q['templateid']) ? (int) $q['templateid'] : null;
        $series = isset($q['series']) && ctype_digit((string) $q['series']) ? (int) $q['series'] : null;
        $layers = ($q['layers'] ?? '') === '1';

        return compact('kind', 'count', 'max', 'rarity', 'category', 'template', 'series', 'layers');
    }

    public static function find(array $q): array
    {
        $p = self::params($q);
        $query = SaleOffer::query()->notBlocked()->notDust()->where('is_dapper', false)->where('is_completed', false);
        PortalLocks::excludeCrossedSales($query);

        if ($p['kind'] === 'flovatar') {
            $query->whereItemType(Flovatar::class);
            if ($p['rarity']) {
                $query->whereIn('item_id', self::flovatarRarityIds($p['rarity']));
            }
        } else {
            $query->whereItemType(FlovatarComponent::class);
            $templates = self::templates($p);
            $query->whereIn('item_id', FlovatarComponent::query()->select('id')->whereIn('flovatar_template_id', $templates->keys()->all() ?: [0]));
        }
        if ($p['max'] !== null) {
            $query->where('price', '<=', $p['max'] + 0.000001);
        }

        $matching = (clone $query)->count();
        $rows = $query->orderBy('price')->orderBy('id')->limit(min(self::MAX_ROWS, $p['count'] * 2 + 20))
            ->get(['id', 'item_id', 'item_type', 'flow_id', 'flow_address', 'price']);

        $items = $p['kind'] === 'flovatar' ? self::flovatarItems($rows) : self::flobitItems($rows, $templates ?? collect());

        return ['kind' => $p['kind'], 'count' => $p['count'], 'maxprice' => $p['max'], 'matching' => $matching, 'items' => $items];
    }

    /** flovatar_templates.id => template row for the Flobit filters. */
    private static function templates(array $p)
    {
        $t = FlovatarTemplate::query()->whereNotNull('flow_id');
        if ($p['category']) {
            $t->where('category', $p['category']);
        } else {
            $t->whereNotIn('category', self::NOT_FLOBITS);
        }
        if ($p['layers']) {
            $t->whereIn('category', self::LAYERS);
        }
        if ($p['rarity']) {
            $t->where('rarity', $p['rarity']);
        }
        if ($p['template']) {
            $t->where('flow_id', $p['template']);
        }
        if ($p['series']) {
            $t->where('series', $p['series']);
        }

        return $t->get(['id', 'flow_id', 'name', 'rarity', 'category', 'series'])->keyBy('id');
    }

    /** Flovatar ids of one rarity, same rule as the marketplace filter (highest Flobit rarity it wears). */
    private static function flovatarRarityIds(string $rarity)
    {
        $q = Flovatar::query()->select('id');

        return match ($rarity) {
            'common' => $q->where('rare_count', 0)->where('epic_count', 0)->where('legendary_count', 0),
            'rare' => $q->where('rare_count', '>', 0)->where('epic_count', 0)->where('legendary_count', 0),
            'epic' => $q->where('epic_count', '>', 0)->where('legendary_count', 0),
            default => $q->where('legendary_count', '>', 0),
        };
    }

    private static function flobitItems($rows, $templates): array
    {
        $comps = FlovatarComponent::query()->whereIn('id', $rows->pluck('item_id')->all())->get(['id', 'flow_id', 'mint', 'flovatar_template_id'])->keyBy('id');
        $out = [];
        foreach ($rows as $r) {
            $c = $comps[$r->item_id] ?? null;
            $t = $c ? ($templates[$c->flovatar_template_id] ?? null) : null;
            if (! $c || ! $t) {
                continue;
            }
            $out[] = ['kind' => 'flobit', 'id' => (string) $r->flow_id, 'seller' => strtolower((string) $r->flow_address), 'price' => round((float) $r->price, 6),
                'name' => (string) $t->name, 'rarity' => (string) $t->rarity, 'category' => (string) $t->category,
                'templateId' => (string) $t->flow_id, 'series' => $t->series !== null ? (int) $t->series : null,
                'mint' => $c->mint !== null ? (int) $c->mint : null, 'thumb' => '/api/image/template/'.$t->flow_id];
        }

        return $out;
    }

    private static function flovatarItems($rows): array
    {
        $flovs = Flovatar::query()->whereIn('id', $rows->pluck('item_id')->all())->get(['id', 'flow_id', 'name', 'rare_count', 'epic_count', 'legendary_count'])->keyBy('id');
        $out = [];
        foreach ($rows as $r) {
            $f = $flovs[$r->item_id] ?? null;
            if (! $f) {
                continue;
            }
            $rarity = $f->legendary_count > 0 ? 'legendary' : ($f->epic_count > 0 ? 'epic' : ($f->rare_count > 0 ? 'rare' : 'common'));
            $out[] = ['kind' => 'flovatar', 'id' => (string) $r->flow_id, 'seller' => strtolower((string) $r->flow_address), 'price' => round((float) $r->price, 6),
                'name' => $f->name !== null && $f->name !== '' ? (string) $f->name : 'Flovatar #'.$f->flow_id, 'rarity' => $rarity, 'category' => 'flovatar',
                'templateId' => '', 'series' => null, 'mint' => (int) $f->flow_id, 'thumb' => '/api/image/'.$f->flow_id];
        }

        return $out;
    }
}
