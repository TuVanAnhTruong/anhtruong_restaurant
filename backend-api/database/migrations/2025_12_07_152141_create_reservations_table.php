<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();

            // Khách hàng đặt
            $table->unsignedBigInteger('customer_id');

            // Bàn được đặt
            $table->unsignedBigInteger('table_id');

            // Danh sách món đã chọn (nếu có)
            $table->json('reservation_item')->nullable();

            // Số lượng khách
            $table->integer('guest_count')->default(1);

            // Trạng thái đơn
            $table->enum('status', ['pending', 'confirm', 'cancelled'])
                ->default('pending');

            $table->timestamps();

            // Khóa ngoại (nếu có bảng customer & tables)
            $table->foreign('customer_id')->references('id')->on('customers')->onDelete('cascade');
            $table->foreign('table_id')->references('id')->on('tables')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
