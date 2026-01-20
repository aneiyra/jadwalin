<?php

namespace App\Http\Controllers\android;

use App\Http\Controllers\Controller;
use App\Models\EskulJurusanModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class LoginController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required',
            'password' => 'required'
        ]);

        $eskul = EskulJurusanModel::where('nama', $request->username)
            ->orWhere('ketua', $request->username)
            ->first();

        if (!$eskul) {
            return response()->json([
                'status' => false,
                'message' => 'Username tidak ditemukan'
            ], 401);
        }

        // Cek pakai hash dulu (kolom password)
        if (!Hash::check($request->password, $eskul->password)) {
            // Kalau gagal, baru fallback cek plaintext password_asli
            if ($request->password !== ($eskul->password_asli ?? 'smkn1juara')) {
                return response()->json([
                    'status' => false,
                    'message' => 'Password salah'
                ], 401);
            }
        }

        // Login berhasil
        return response()->json([
            'status'        => true,
            'message'       => 'Login berhasil',
            'id_eksjur'     => $eskul->id_eksjur,
            'nama'          => $eskul->nama,
            'ketua'         => $eskul->ketua,
            'kontak_ketua'  => $eskul->kontak_ketua,
            'email'         => $eskul->email,
            'foto'          => $eskul->foto
        ]);
    }
}
