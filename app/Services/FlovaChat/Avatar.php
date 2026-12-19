<?php

namespace App\Services\FlovaChat;

use App\Models\Flovatar;
use App\Models\FlovatarTemplate;
use App\Support\TemplateSvgs;

/**
 * The talking avatar of the chat page: the Flovatar's layers split around the mouth, plus a few mouth templates
 * (picked by NAME, template ids differ between networks) that the page swaps while the voice plays. Layer order is
 * the builder's: background, body, clothing, nose, MOUTH, facial hair, hair, eyes, accessory, eyeglasses, hat.
 * Only the templates this Flovatar uses are sent (never the whole template table).
 */
class Avatar
{
    /** @return array{before:string,mouth:string,after:string,mouths:array<int,string>}|null */
    public static function layers(Flovatar $flovatar): ?array
    {
        $meta = $flovatar->flow_metadata;
        $combination = (string) ($meta['metadata']['combination'] ?? '');
        $ids = self::parseCombination($combination);
        if (! $ids || ! $ids['mouth']) {
            return null;
        }
        $svg = fn ($id) => $id ? TemplateSvgs::get($id) : '';

        // the background is its own layer: it stays still while the Flovatar bobs when talking
        $background = $svg($meta['backgroundId'] ?? null);
        $before = $svg($ids['body']).$svg($ids['clothing']).$svg($ids['nose']);
        $mouth = $svg($ids['mouth']);
        $after = $svg($ids['facialHair']).$svg($ids['hair']).$svg($ids['eyes'])
            .$svg($meta['accessoryId'] ?? null).$svg($meta['eyeglassesId'] ?? null).$svg($meta['hatId'] ?? null);
        if ($mouth === '' || $before === '') {
            return null;
        }

        $names = (array) config('flovachat.mouths');
        $mouths = $names ? FlovatarTemplate::where('category', 'mouth')->whereIn('name', $names)
            ->where('flow_id', '!=', $ids['mouth'])->orderBy('flow_id')->limit(6)->pluck('svg')->filter()->values()->all() : [];

        return ['background' => $background, 'before' => $before, 'mouth' => $mouth, 'after' => $after, 'mouths' => $mouths];
    }

    /** "B53H371FxE262N454M442C145" -> body/hair/facialHair/eyes/nose/mouth/clothing template ids. */
    public static function parseCombination(string $c): ?array
    {
        if (! preg_match('/^B(\d+)H(\d+)F(\d+|x)E(\d+)N(\d+)M(\d+)C(\d+)$/', $c, $m)) {
            return null;
        }

        return ['body' => (int) $m[1], 'hair' => (int) $m[2], 'facialHair' => $m[3] === 'x' ? 0 : (int) $m[3],
            'eyes' => (int) $m[4], 'nose' => (int) $m[5], 'mouth' => (int) $m[6], 'clothing' => (int) $m[7]];
    }
}
