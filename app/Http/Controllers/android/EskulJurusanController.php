<?php

namespace App\Http\Controllers\android;

use App\Http\Controllers\Controller;
use App\Models\EskulJurusanModel;
use Illuminate\Http\Request;

class EskulJurusanController extends Controller
{
    // GET /api/eskul/{id}
    public function show($id)
    {
        $eskul = EskulJurusanModel::find($id);
        if (!$eskul) {
            return response()->json([
                'status' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'id_eksjur' => $eskul->id_eksjur,
            'nama' => $eskul->nama,
            'email' => $eskul->email,
            'foto' => $eskul->foto,
        ]);
    }
}