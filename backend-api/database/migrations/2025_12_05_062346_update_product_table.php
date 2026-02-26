<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
{
    Schema::table('product', function (Blueprint $table) {
        if (Schema::hasColumn('product', 'image_url')) {
            $table->dropColumn('image_url');
        }

        if (Schema::hasColumn('product', 'content')) {
            $table->dropColumn('content');
        }

        if (Schema::hasColumn('product', 'price_discount')) {
            $table->dropColumn('price_discount');
        }

        // Thêm cột mới nếu chưa có
        if (!Schema::hasColumn('product', 'image')) {
            $table->string('image')->nullable()->after('name');
        }

        if (!Schema::hasColumn('product', 'status')) {
            $table->enum('status', ['Còn', 'Hết'])->default('Còn')->after('price');
        }
    });
}

};
