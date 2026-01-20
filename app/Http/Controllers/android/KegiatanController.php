<?php

namespace App\Http\Controllers\android;

use App\Http\Controllers\Controller;
use App\Models\DMKegiatan;
use Illuminate\Http\Request;
use App\Models\TempatModel;
use Carbon\Carbon;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class KegiatanController extends Controller
{
    // ambil daftar jadwal sesuai user/eksjur
    public function index(Request $request)
    {
        $idEksjur = $request->input('id_eksjur');
        $jadwal = DMKegiatan::with('tempat')->where('id_eksjur', $idEksjur)->get();

        return response()->json($jadwal);
    }

    // simpan pengajuan baru
    public function store(Request $request)
    {
        $request->validate([
            'nama_kegiatan'      => 'required|string',
            'peserta_kegiatan'   => 'required|string',
            'id_tempat'          => 'required|integer',
            'tanggal_mulai'      => 'required|date',
            'waktu_mulai'        => 'required|string',
            'tanggal_selesai'    => 'nullable|date',
            'waktu_selesai'      => 'required|string',
            'PJ_kegiatan'        => 'required|string',
            'kontak_PJ_kegiatan' => 'required|string',
            'id_eksjur'          => 'required|integer',
        ]);

        // Hitung otomatis hari pelaksanaan dari tanggal_mulai dan tanggal_selesai
        try {
            $hariMulai = Carbon::parse($request->tanggal_mulai)
                ->locale('id')
                ->translatedFormat('l'); // contoh: Jumat

            $hariSelesai = Carbon::parse($request->tanggal_selesai)
                ->locale('id')
                ->translatedFormat('l'); // contoh: Minggu

            // Jika tanggal mulai dan selesai sama → hanya satu hari
            if ($request->tanggal_mulai === $request->tanggal_selesai) {
                $hariPelaksanaan = $hariMulai;
            } else {
                $hariPelaksanaan = "$hariMulai - $hariSelesai";
            }
        } catch (\Exception $e) {
            $hariPelaksanaan = '-';
        }

        // Cek bentrok jadwal
        $bentrok = DMKegiatan::where('id_tempat', $request->id_tempat)
            ->where('hari_pelaksanaan', $hariPelaksanaan)
            ->where(function ($query) use ($request) {
                $query->where('waktu_mulai', '<', $request->waktu_selesai)
                    ->where('waktu_selesai', '>', $request->waktu_mulai);
            })
            ->exists();

        if ($bentrok) {
            return response()->json([
                'status' => false,
                'message' => 'Jadwal bentrok dengan kegiatan lain di tempat dan hari yang sama.'
            ], 200);
        }

        $kegiatan = DMKegiatan::create([
            'nama_kegiatan'      => $request->nama_kegiatan,
            'peserta_kegiatan'   => $request->peserta_kegiatan,
            'id_tempat'          => $request->id_tempat,
            'hari_pelaksanaan'   => $hariPelaksanaan, // sudah otomatis
            'tanggal_mulai'      => $request->tanggal_mulai,
            'waktu_mulai'        => $request->waktu_mulai,
            'tanggal_selesai'    => $request->tanggal_selesai,
            'waktu_selesai'      => $request->waktu_selesai,
            'PJ_kegiatan'        => $request->PJ_kegiatan,
            'kontak_PJ_kegiatan' => $request->kontak_PJ_kegiatan,
            'id_eksjur'          => $request->id_eksjur,
            'status'             => 'diajukan',
        ]);

        return response()->json([
            'status'  => true,
            'message' => 'Pengajuan berhasil',
            'data'    => $kegiatan
        ]);
    }

    // Upload laporan PDF
    public function uploadLaporan(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'id_kegiatan'  => 'required|integer|exists:dm_kegiatan,id',
            'id_eksjur'    => 'required|integer',
            'laporan_pdf'  => 'required|file|mimes:pdf|max:5120', // max 5MB
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status'  => false,
                'message' => 'Validasi gagal',
                'errors'  => $validator->errors()
            ], 422);
        }

        $kegiatan = DMKegiatan::find($request->id_kegiatan);

        // Cek otorisasi
        if ((int)$kegiatan->id_eksjur !== (int)$request->id_eksjur) {
            return response()->json([
                'status'  => false,
                'message' => 'Anda tidak berwenang mengunggah laporan untuk kegiatan ini'
            ], 403);
        }

        try {
            $file = $request->file('laporan_pdf');

            // Simpan ke public/laporan
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('laporan'), $filename);

            // Simpan path relatif di database
            $relativePath = 'laporan/' . $filename;

            $kegiatan->update([
                'laporan_akhir' => $relativePath,
                'status'        => 'selesai'
            ]);

            return response()->json([
                'status'  => true,
                'message' => 'Laporan berhasil diunggah',
                'data'    => [
                    'laporan_url' => $relativePath,
                    'status'      => 'selesai'
                ]
            ]);
        } catch (\Exception $e) {
            Log::error('Upload Laporan Error: ' . $e->getMessage());

            return response()->json([
                'status'  => false,
                'message' => 'Terjadi kesalahan saat menyimpan file'
            ], 500);
        }
    }

    // UPDATE kegiatan yang sudah ada
    public function update(Request $request, $id)
    {
        $request->validate([
            'nama_kegiatan'      => 'required|string',
            'peserta_kegiatan'   => 'required|string',
            'id_tempat'          => 'required|integer',
            'tanggal_mulai'      => 'required|date',
            'waktu_mulai'        => 'required|string',
            'tanggal_selesai'    => 'nullable|date',
            'waktu_selesai'      => 'required|string',
            'PJ_kegiatan'        => 'required|string',
            'kontak_PJ_kegiatan' => 'required|string',
        ]);

        $kegiatan = DMKegiatan::find($id);
        if (!$kegiatan) {
            return response()->json(['status' => false, 'message' => 'Kegiatan tidak ditemukan'], 404);
        }

        try {
            $hariMulai = Carbon::parse($request->tanggal_mulai)->locale('id')->translatedFormat('l');
            $hariSelesai = $request->tanggal_selesai
                ? Carbon::parse($request->tanggal_selesai)->locale('id')->translatedFormat('l')
                : $hariMulai;

            $hariPelaksanaan = ($request->tanggal_mulai === $request->tanggal_selesai)
                ? $hariMulai
                : "$hariMulai - $hariSelesai";

            $kegiatan->update([
                'nama_kegiatan'      => $request->nama_kegiatan,
                'peserta_kegiatan'   => $request->peserta_kegiatan,
                'id_tempat'          => $request->id_tempat,
                'hari_pelaksanaan'   => $hariPelaksanaan,
                'tanggal_mulai'      => $request->tanggal_mulai,
                'tanggal_selesai'    => $request->tanggal_selesai,
                'waktu_mulai'        => $request->waktu_mulai,
                'waktu_selesai'      => $request->waktu_selesai,
                'PJ_kegiatan'        => $request->PJ_kegiatan,
                'kontak_PJ_kegiatan' => $request->kontak_PJ_kegiatan,
            ]);

            // Tambahkan response sukses di sini
            return response()->json([
                'status' => true,
                'message' => 'Kegiatan berhasil diperbarui',
                'data' => $kegiatan
            ]);

        } catch (\Exception $e) {
            Log::error('Update kegiatan error: '.$e->getMessage());
            return response()->json(['status' => false, 'message' => 'Terjadi kesalahan server'], 500);
        }
        
    }

    // bentrok update
    public function cekBentrok(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'tanggal_mulai'   => 'required|date',
            'tanggal_selesai' => 'required|date',
            'waktu_mulai'     => 'required|string',
            'waktu_selesai'   => 'required|string',
            'id_tempat'       => 'required|integer',
            'ignore_id'       => 'nullable|integer'
        ]);

        if ($validator->fails()) {
            return response()->json(['bentrok' => false]);
        }

        // Buat timestamp penuh
        $start = Carbon::parse($request->tanggal_mulai . ' ' . $request->waktu_mulai);
        $end   = Carbon::parse($request->tanggal_selesai . ' ' . $request->waktu_selesai);

        // Query cek rentang waktu
        $query = DMKegiatan::where('id_tempat', $request->id_tempat)
            ->where(function ($q) use ($start, $end) {
                $q->whereRaw("TIMESTAMP(tanggal_mulai, waktu_mulai) < ?", [$end])
                ->whereRaw("TIMESTAMP(tanggal_selesai, waktu_selesai) > ?", [$start]);
            });

        // Abaikan jadwal yang sedang diedit
        if ($request->ignore_id) {
            $query->where('id', '!=', $request->ignore_id);
        }

        $bentrok = $query->exists();

        return response()->json(['bentrok' => $bentrok]);
    }

    // Akses laporan PDF (agar bisa dibuka dari Android dengan MIME type benar)
    public function getLaporan($filename)
    {
        $path = public_path('laporan/' . $filename);

        if (!File::exists($path)) {
            return response()->json([
                'status' => false,
                'message' => 'File tidak ditemukan'
            ], 404);
        }

        $file = File::get($path);
        $type = File::mimeType($path);

        return Response::make($file, 200)
            ->header("Content-Type", $type)
            ->header("Content-Disposition", "inline; filename=\"$filename\"");
    }

    // Daftar tempat kegiatan
    public function tempatList()
    {
        return response()->json(TempatModel::all(['id_tempat', 'nama']));
    }

    // Daftar hari
    public function hariList()
    {
        return response()->json(['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu']);
    }
}