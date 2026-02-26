<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
{
    // Xóa hết dữ liệu cũ trước khi seed
    DB::table('product')->truncate();

    for ($i = 1; $i <= 25; $i++) {
        DB::table('product')->insert([
            'category_id' => 1,
            'name' => 'Sản phẩm '.$i,
            'image' => 'hinh'.$i.'.png',
            'price' => rand(100000, 500000),
            'status' => 'Còn',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}

}
