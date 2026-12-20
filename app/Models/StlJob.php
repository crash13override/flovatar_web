<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** A Flovatar STL build waiting for / leased by the agent-box worker (App\Services\Stl\StlJobs). */
class StlJob extends Model
{
    protected $guarded = [];

    protected $casts = [
        'force' => 'boolean',
        'available_at' => 'datetime',
        'lease_until' => 'datetime',
    ];
}
