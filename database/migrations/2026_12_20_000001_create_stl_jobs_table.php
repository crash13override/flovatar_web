<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // STL builds handed to the agent-box worker (STL_REMOTE=true; KB notes/stl-service.md "Agent worker").
        // One row per Flovatar while a build is wanted; the row is deleted once the worker's file is verified on R2.
        Schema::create('stl_jobs', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('flow_id')->unique();
            $table->string('parts_hash', 40)->nullable();         // plan hash when queued/claimed
            $table->boolean('force')->default(false);
            $table->string('status', 16)->default('pending');     // pending | leased | failed
            $table->timestamp('available_at')->nullable()->index();
            $table->timestamp('lease_until')->nullable();
            $table->unsignedSmallInteger('attempts')->default(0);
            $table->text('error')->nullable();
            $table->timestamps();
            $table->index(['status', 'available_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stl_jobs');
    }
};
