<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TempatModel extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'tempat';
    protected $primaryKey = 'id_tempat';

    protected $fillable = [
        'nama',
    ];

    // Relasi ke DMKegiatan
    public function kegiatan()
    {
        return $this->hasMany(DMKegiatan::class, 'id_tempat', 'id_tempat');
    }
}
