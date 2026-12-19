<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\AsCollection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * FlovaChat conversation of one wallet address with one Flovatar persona. Messages live in gpt_messages; gpt_id is
 * the legacy OpenAI thread id (old history stayed at OpenAI and is not shown).
 */
class GptThread extends Model
{
    use HasFactory;


    protected $casts = [
        'metadata' => AsCollection::class
    ];
    protected $guarded = [];

    public function assistant()
    {
        return $this->belongsTo(GptAssistant::class);
    }

    public function messages()
    {
        return $this->hasMany(GptMessage::class, 'gpt_thread_id');
    }
}
