<?php

namespace App\Http\Controllers;

use App\Jobs\ProcessDbBackup;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File; // Tambahkan File Facade
use Carbon\Carbon; // Tambahkan Carbon untuk formatting waktu

class BackupController extends Controller
{
    public function index()
    {
        return inertia('cadangkan-database');
    }

    /**
     * Mengambil daftar file backup dari filesystem (bukan DB).
     */
    public function getBackups()
    {
        $backupDir = storage_path('app/backups');
        $files = [];

        // Pastikan direktori ada sebelum memindai
        if (File::exists($backupDir)) {
            // Ambil semua file .sql dari direktori backups
            $allFiles = File::files($backupDir);
            
            foreach ($allFiles as $index => $file) {
                // HANYA proses file dengan ekstensi .sql
                if ($file->getExtension() !== 'sql') {
                    continue;
                }
                
                $fileName = $file->getFilename();

                // Kita harus mengembalikan array yang sesuai dengan interface React (id, path, created_at)
                $files[] = [
                    // ID dummy, karena kita tidak pakai DB
                    'id' => $index + 1,
                    // Path adalah nama file backup
                    'path' => $fileName,
                    // Ambil waktu modifikasi file dan format untuk tampilan React
                    'created_at' => Carbon::createFromTimestamp($file->getMTime())
                                            ->setTimezone(config('app.timezone'))
                                            ->translatedFormat('d F Y, H:i:s'),
                ];
            }
        }

        // Urutkan berdasarkan waktu buat (terbaru di atas)
        return collect($files)->sortByDesc('created_at')->values()->all();
    }

    public function backup()
    {
        // Mendispatch job ke queue
        ProcessDbBackup::dispatch(Auth::id());
        return response()->json(['queued' => true]);
    }

    /**
     * Mendownload file backup.
     */
    public function downloadBackup(string $path)
    {
        // basename() memastikan kita hanya mengambil nama file untuk mencegah directory traversal
        $safeFileName = basename($path);
        // Path lengkap file tujuan
        $fullPath = storage_path('app/backups/' . $safeFileName);

        // Cek jika file ada
        if (!File::exists($fullPath)) {
            abort(404, "File backup tidak ditemukan.");
        }

        // Paksa download
        return response()->download($fullPath, $safeFileName);
    }

    /**
     * Menghapus file backup.
     */
    public function deleteBackup(Request $request)
    {
        // basename() memastikan kita hanya mengambil nama file untuk mencegah directory traversal
        $safeFileName = basename($request->backup_file);
        // Path lengkap file yang akan dihapus
        $fullPath = storage_path('app/backups/' . $safeFileName);

        // Hapus file fisik
        if (File::exists($fullPath)) {
            File::delete($fullPath);
            return response()->json(['deleted' => true, 'message' => 'Backup berhasil dihapus']);
        }
        
        return response()->json(['deleted' => false, 'message' => 'File tidak ditemukan'], 404);
    }
}