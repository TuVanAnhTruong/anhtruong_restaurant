<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('users')->insert([
    'name' => 'admin',
    'password' => sha1('123456'),
    'role' => 'admin',
    'status' => 'active',
    'created_at' => now(),
    'updated_at' => now(),
]);

for ($i = 1; $i <= 9; $i++) {
    DB::table('users')->insert([
        'name' => 'staff' . $i,
        'password' => sha1('123456'),
        'role' => 'staff',
        'status' => 'active',
        'created_at' => now(),
        'updated_at' => now(),
    ]);
}

    }
}
