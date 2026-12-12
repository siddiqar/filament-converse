<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('converse_threads', 'tenant_id')) {
            Schema::table('converse_threads', function (Blueprint $table): void {
                $table->uuid('tenant_id')->nullable()->index();
                $table->uuid('user_id')->nullable()->index();
                $table->json('context_metadata')->nullable();
            });
        }

        if (! Schema::hasColumn('converse_messages', 'tenant_id')) {
            Schema::table('converse_messages', function (Blueprint $table): void {
                $table->uuid('tenant_id')->nullable()->index();
            });
        }
    }

    public function down(): void
    {
        Schema::table('converse_messages', function (Blueprint $table): void {
            $table->dropColumn('tenant_id');
        });

        Schema::table('converse_threads', function (Blueprint $table): void {
            $table->dropColumn(['tenant_id', 'user_id', 'context_metadata']);
        });
    }
};
