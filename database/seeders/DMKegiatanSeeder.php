<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\DmKegiatan;

class DMKegiatanSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('dm_kegiatan')->insert([
            [
                'nama_kegiatan' => 'Orasi Pemilihan Calon Koordinator Jurusan',
                'id_tempat' => 3,
                'peserta_kegiatan' => 'Siswa/i RPL dan Guru',
                'hari_pelaksanaan' => 'Sabtu',
                'tanggal_mulai' => '2025-01-13',
                'waktu_mulai' => '08:00:00',
                'tanggal_selesai' => '2025-01-13',
                'waktu_selesai' => '14:00:00',
                'PJ_kegiatan' => 'Ikmal',
                'kontak_PJ_kegiatan' => '081234567890',
                'id_eksjur' => 4,
                'laporan_akhir' => null,
                'status' => 'diajukan',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
