<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('tables')->insert([
            [
                'table_name' => 'Bàn 1',
                'status' => 'available',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'table_name' => 'Bàn 2',
                'status' => 'occupied',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'table_name' => 'Bàn 3',
                'status' => 'reserved',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);
    }
}
