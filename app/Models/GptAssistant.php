<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\AsCollection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * FlovaChat persona of one Flovatar (flow_id): public description, owner-written instructions, ElevenLabs voice.
 * Created lazily on the first chat message (never on a page view). gpt_id = legacy OpenAI assistant id (null for
 * personas created since the Dec 2026 relaunch, which runs on the Responses API).
 */
class GptAssistant extends Model
{
    use HasFactory;

    protected $casts = [
        'metadata' => AsCollection::class,
        'suggestions' => AsCollection::class,
    ];
    protected $guarded = [];


    public function threads()
    {
        return $this->hasMany(GptThread::class);
    }
    public function flovatar()
    {
        return $this->hasOne(Flovatar::class, 'flow_id', 'flow_id');
    }
}
