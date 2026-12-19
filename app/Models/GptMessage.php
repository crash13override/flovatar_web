<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * One FlovaChat message (user or assistant) of a thread (wallet address x Flovatar persona). Assistant rows carry the
 * metered usage (tokens/USD) and the cached voice file. See App\Services\FlovaChat\FlovaChat.
 */
class GptMessage extends Model
{
    protected $guarded = [];

    protected $casts = [
        'usd' => 'float',
        'usd_equiv' => 'float',
        'tts_usd' => 'float',
        'tts_at' => 'datetime',
    ];

    public function thread()
    {
        return $this->belongsTo(GptThread::class, 'gpt_thread_id');
    }
}
