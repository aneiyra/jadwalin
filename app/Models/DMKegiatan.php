<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DMKegiatan extends Model
{
    use HasFactory;

    protected $table = 'dm_kegiatan';
    protected $primaryKey = 'id';

    protected $fillable = [
        'nama_kegiatan',
        'id_tempat',
        'peserta_kegiatan',
        'hari_pelaksanaan',
        'tanggal_mulai',
        'waktu_mulai',
        'tanggal_selesai',
        'waktu_selesai',
        'PJ_kegiatan',
        'kontak_PJ_kegiatan',
        'id_eksjur',
        'laporan_akhir',
        'status',
    ];

    protected $attributes = [
        'status' => 'diajukan',
    ];


    // Relasi ke Tempat
    public function eskulJurusan()
    {
        return $this->belongsTo(EskulJurusanModel::class, 'id_eksjur', 'id_eksjur');
    }

    public function tempat()
    {
        return $this->belongsTo(TempatModel::class, 'id_tempat', 'id_tempat');
    }
}