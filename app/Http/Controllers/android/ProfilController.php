<?php

namespace App\Http\Controllers\android;

use App\Http\Controllers\Controller;
use App\Models\EskulJurusanModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class ProfilController extends Controller
{
    // Ambil data profil berdasarkan ID
    public function getProfil($id)
    {
        $eskul = EskulJurusanModel::find($id);

        if (!$eskul) {
            return response()->json([
                'status' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        // Default password jika kosong
        if (empty($eskul->password)) {
            $eskul->password = Hash::make('smkn1juara');
            $eskul->password_asli = 'smkn1juara';
            $eskul->save();
        }

        // Default pembina & ketua jika belum ada
        $eskul->pembina = $eskul->pembina ?? 'Isi nama pembina';
        $eskul->kontak_pembina = $eskul->kontak_pembina ?? 'Isi nomor pembina';
        $eskul->ketua = $eskul->ketua ?? 'Isi nama ketua';
        $eskul->kontak_ketua = $eskul->kontak_ketua ?? 'Isi nomor ketua';

        // Balikan data dengan struktur rapi
        return response()->json([
            'status' => true,
            'message' => 'Data profil berhasil diambil',
            'data' => [
                'id_eksjur' => $eskul->id_eksjur,
                'nama' => $eskul->nama,
                'email' => $eskul->email,
                'password' => $eskul->password,
                'pembina' => $eskul->pembina,
                'kontak_pembina' => $eskul->kontak_pembina,
                'ketua' => $eskul->ketua,
                'kontak_ketua' => $eskul->kontak_ketua,
                'foto' => $eskul->foto,
                'password_asli' => $eskul->password_asli, // tambahkan ini
            ]
        ]);
    }

    // Update profil berdasarkan ID
    public function updateProfil(Request $request, $id)
    {
        $eskul = EskulJurusanModel::find($id);

        if (!$eskul) {
            return response()->json([
                'status' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        // Update field yang ada
        $eskul->email = $request->email ?? $eskul->email;
        $eskul->pembina = $request->pembina ?? $eskul->pembina;
        $eskul->kontak_pembina = $request->kontak_pembina ?? $eskul->kontak_pembina;
        $eskul->ketua = $request->ketua ?? $eskul->ketua;
        $eskul->kontak_ketua = $request->kontak_ketua ?? $eskul->kontak_ketua;

        // Update password jika dikirim
        if (!empty($request->password)) {
            $eskul->password_asli = $request->password;
            $eskul->password = Hash::make($request->password);
        }

        // Update foto profil
        if ($request->hasFile('foto')) {
            $file = $request->file('foto');
            $path = $file->store('/foto_profil', 'public');
            $eskul->foto = $path;
        }

        $eskul->save();

        return response()->json([
            'status' => true,
            'message' => 'Profil berhasil diperbarui',
            'data' => $eskul
        ]);
    }
}
