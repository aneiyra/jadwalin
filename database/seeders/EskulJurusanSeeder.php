<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class EskulJurusanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [
                'nama' => 'IOP',
                'email' => 'iop@gmail.com',
                'ketua' => 'Agam',
                'kontak_ketua' => '085215455205',
                'pembina' => 'Gita Sahara Putri',
                'kontak_pembina' => '085721177048',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'MEKA',
                'email' => 'meka@gmail.com',
                'ketua' => 'Riyandra',
                'kontak_ketua' => '082130886638',
                'pembina' => 'Budiman',
                'kontak_pembina' => '081221800576',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'PSPT',
                'email' => 'pspt@gmail.com',
                'ketua' => 'Ariij',
                'kontak_ketua' => '08818231298',
                'pembina' => 'Raden Yulia Ramdani',
                'kontak_pembina' => '08562169615',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'RPL',
                'email' => 'rpl@gmail.com',
                'ketua' => 'Rafi',
                'kontak_ketua' => '0895632386000',
                'pembina' => 'Agus Rahmawan',
                'kontak_pembina' => '08156211298',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'SIJA',
                'email' => 'sija@gmail.com',
                'ketua' => 'Galih',
                'kontak_ketua' => '0',
                'pembina' => 'Antoni Budiman',
                'kontak_pembina' => '089528040614',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'TEI',
                'email' => 'tei@gmail.com',
                'ketua' => 'Reza',
                'kontak_ketua' => '082213370201 ',
                'pembina' => 'Edi Nur Rochman',
                'kontak_pembina' => '085720093239',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'TEK',
                'email' => 'tek@gmail.com',
                'ketua' => 'Asa Dariel',
                'kontak_ketua' => '089699053983',
                'pembina' => 'Ipit Ganda Permana',
                'kontak_pembina' => '085876742614',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'TOI',
                'email' => 'toi@gmail.com',
                'ketua' => 'Jaya',
                'kontak_ketua' => '083857993562',
                'pembina' => 'Adi Supriyadi',
                'kontak_pembina' => '085720559071',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
            [
                'nama' => 'TPTUP',
                'email' => 'tptup@gmail.com',
                'ketua' => 'Raditya',
                'kontak_ketua' => '085795641366',
                'pembina' => 'Anang',
                'kontak_pembina' => '081221800507',
                'password' => Hash::make('smkn1juara'),
                'password_asli' => 'smkn1juara'
            ],
        ];

        foreach ($data as &$item) {
            $item['foto'] = null;
            $item['created_at'] = now();
            $item['updated_at'] = now();
        }

        DB::table('eskul_jurusan')->insert($data);
    }
}