<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TempatSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tempat')->insert([
            ['id_tempat' => 1, 'nama' => 'Lapang 1', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 2, 'nama' => 'Lapang 2', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 3, 'nama' => 'Aula', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 4, 'nama' => 'Ruang Multimedia', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 5, 'nama' => 'Jabar Smart Classroom', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 6, 'nama' => 'Masjid Ulul Albab', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 7, 'nama' => 'UKS', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 8, 'nama' => 'Ruang Kesenian', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 9, 'nama' => 'Parkiran GTK', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 10, 'nama' => 'Ruang NA X IOP', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 11, 'nama' => 'Ruang NA X MEKA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 12, 'nama' => 'Ruang NA X PSPT', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 13, 'nama' => 'Ruang NA X RPL', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 14, 'nama' => 'Ruang NA X SIJA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 15, 'nama' => 'Ruang NA X TEI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 16, 'nama' => 'Ruang NA X TEK', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 17, 'nama' => 'Ruang NA X TOI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 18, 'nama' => 'Ruang NA X TPTUP', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 19, 'nama' => 'Ruang NA XI IOP', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 20, 'nama' => 'Ruang NA XI MEKA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 21, 'nama' => 'Ruang NA XI PSPT', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 22, 'nama' => 'Ruang NA XI RPL', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 23, 'nama' => 'Ruang NA XI SIJA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 24, 'nama' => 'Ruang NA XI TEI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 25, 'nama' => 'Ruang NA XI TEK', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 26, 'nama' => 'Ruang NA XI TOI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 27, 'nama' => 'Ruang NA XI TPTUP', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 28, 'nama' => 'Ruang NA XII IOP', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 29, 'nama' => 'Ruang NA XII MEKA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 30, 'nama' => 'Ruang NA XII PSPT', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 31, 'nama' => 'Ruang NA XII RPL', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 32, 'nama' => 'Ruang NA XII SIJA', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 33, 'nama' => 'Ruang NA XII TEI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 34, 'nama' => 'Ruang NA XII TEK', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 35, 'nama' => 'Ruang NA XII TOI', 'created_at' => now(), 'updated_at' => now()],
            ['id_tempat' => 36, 'nama' => 'Ruang NA XII TPTUP', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
