<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * FlovaChat relaunch (Dec 2026): personas and threads no longer live at OpenAI (Assistants API retired), so their old
 * OpenAI ids become optional, and the conversation itself is stored here (gpt_messages) with the metered usage.
 * Additive only: existing rows (752 personas, 2,677 legacy threads) are kept as they are.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gpt_assistants', function (Blueprint $table) {
            $table->string('gpt_id')->nullable()->change();
        });
        Schema::table('gpt_threads', function (Blueprint $table) {
            $table->string('gpt_id')->nullable()->change();
        });

        Schema::create('gpt_messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('gpt_thread_id')->constrained('gpt_threads')->cascadeOnDelete();
            $table->unsignedBigInteger('gpt_assistant_id')->index();
            $table->string('flow_address', 32);
            $table->string('role', 16); // user | assistant
            $table->text('content');
            // assistant rows: provider + exact model id + usage (tokens_in includes tokens_cached) + metered USD
            $table->string('provider', 16)->nullable();
            $table->string('model', 64)->nullable();
            $table->unsignedInteger('tokens_in')->default(0);
            $table->unsignedInteger('tokens_cached')->default(0);
            $table->unsignedInteger('tokens_out')->default(0);
            $table->decimal('usd', 12, 6)->default(0);
            // user rows: salted hash of the client IP (per-IP daily cap), never the IP itself
            $table->string('ip_hash', 64)->nullable();
            // assistant rows: voice generated on demand, cached per message
            $table->string('tts_path')->nullable();
            $table->string('tts_model', 64)->nullable();
            $table->unsignedInteger('tts_chars')->default(0);
            $table->decimal('tts_usd', 12, 6)->default(0);
            $table->timestamp('tts_at')->nullable();
            $table->timestamps();

            $table->index(['flow_address', 'role', 'created_at']);
            $table->index(['ip_hash', 'created_at']);
            $table->index(['flow_address', 'tts_at']);
            $table->index('created_at');
            $table->index('tts_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('gpt_messages');
        // gpt_id stays nullable: rows created since may have no OpenAI id
    }
};
