<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'erwin@gmail.com'],
            [
                'name' => 'Erwin',
                'password' => Hash::make('erwin123'),
                'password_asli' => 'erwin123',
                'role' => 'super-admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'ninasuryani@gmail.com'],
            [
                'name' => 'Nina Suryani',
                'password' => Hash::make('nina123'),
                'password_asli' => 'nina123',
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'denianwar@gmail.com'],
            [
                'name' => 'Deni Anwar',
                'password' => Hash::make('deni123'),
                'password_asli' => 'deni123',
                'role' => 'admin',
            ]
        );        
    }
}
