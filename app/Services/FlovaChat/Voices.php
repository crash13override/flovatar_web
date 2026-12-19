<?php

namespace App\Services\FlovaChat;

/** Curated ElevenLabs voices (config/flovachat.php): allowlist for the editor, legacy id mapping, default. */
class Voices
{
    /** @return array<string,string> voice_id => label */
    public static function all(): array
    {
        return (array) config('flovachat.voices');
    }

    public static function allowed(?string $id): bool
    {
        return is_string($id) && array_key_exists($id, self::all());
    }

    /** Voice actually used for a persona: allowlisted id, else the replacement of a retired Default voice, else default. */
    public static function resolve(?string $id): string
    {
        if (self::allowed($id)) {
            return $id;
        }
        $legacy = (array) config('flovachat.legacy_voices');
        if (is_string($id) && isset($legacy[$id])) {
            return $legacy[$id];
        }

        return (string) config('flovachat.default_voice');
    }

    /** @return array<int,array{id:string,name:string}> */
    public static function forEditor(): array
    {
        $out = [];
        foreach (self::all() as $id => $label) {
            $out[] = ['id' => $id, 'name' => $label];
        }

        return $out;
    }
}
