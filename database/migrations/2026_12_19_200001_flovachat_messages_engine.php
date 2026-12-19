<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * FlovaChat on the Desiglicious AI gateway (Dec 2026): assistant rows record the engine that answered
 * (api = paid per token by us | subscription = the owner's subscription via the gateway | stub) and the API-list-price
 * equivalent. `usd` stays REAL money only (what the monthly ceiling sums). Additive.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gpt_messages', function (Blueprint $table) {
            $table->string('engine', 16)->nullable()->after('model');
            $table->decimal('usd_equiv', 12, 6)->default(0)->after('usd');
        });
    }

    public function down(): void
    {
        Schema::table('gpt_messages', function (Blueprint $table) {
            $table->dropColumn(['engine', 'usd_equiv']);
        });
    }
};
