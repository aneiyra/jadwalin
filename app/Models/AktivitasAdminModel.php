<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AktivitasAdminModel extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'aktivitas_admin';

    protected $fillable = [
        'admin_id',
        'aksi',
        'target',
        'target_nama',
        'deskripsi',
    ];

    public function admin()
    {
        return $this->belongsTo(User::class, 'admin_id');
    }
}
