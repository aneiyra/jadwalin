<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Hash;

class EskulJurusanModel extends Model
{
    use HasFactory, SoftDeletes;
    protected $table = 'eskul_jurusan';

    // Primary key (karena default Laravel "id", sedangkan di tabel kamu "id_eksjur")
    protected $primaryKey = 'id_eksjur';

    // Field yang bisa diisi
    protected $fillable = [
        'nama', 
        'email', 
        'password', 
        'password_asli', 
        'foto',
        'pembina', 
        'kontak_pembina', 
        'ketua', 
        'kontak_ketua'
    ];

    protected static function booted()
    {
        static::creating(function ($eskulJurusan) {
            if (empty($eskulJurusan->password)) {
                $eskulJurusan->password = Hash::make('smkn1juara');
            }
        });
    }

    public function setPasswordAttribute($value)
    {
        // Jangan hash ulang kalau sudah hash sebelumnya
        if (strlen($value) !== 60 || !preg_match('/^\$2y\$/', $value)) {
            $this->attributes['password'] = bcrypt($value);
        } else {
            $this->attributes['password'] = $value;
        }
    }

        // Relasi ke DMKegiatan
    public function kegiatan()
    {
        return $this->hasMany(DMKegiatan::class, 'id_eksjur', 'id_eksjur');
    }
}
