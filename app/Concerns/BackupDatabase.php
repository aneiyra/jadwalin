<?php

namespace App\Concerns;

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

trait BackupDatabase
{
    protected function performBackup(int $user_id)
    {
        try {
            $database = config('database.connections.mysql.database');
            $username = config('database.connections.mysql.username');
            $password = config('database.connections.mysql.password');
            $host     = config('database.connections.mysql.host');
            $port     = config('database.connections.mysql.port');

            // Path mysqldump Windows
            $mysqldumpPath = 'D:\\xampp\\mysql\\bin\\mysqldump.exe'; 
            
            // Folder storage/app/backups
            $backupDir = storage_path('app/backups');
            if (!is_dir($backupDir)) {
                mkdir($backupDir, 0777, true);
            }

            // Nama file (gunakan timestamp dan string random agar unik)
            $backup_file_name = $database . '_backup_' . now()->format('Ymd_His') . '_' . Str::random(6) . '.sql';

            // Path relatif (contoh: backups/filename.sql)
            $relative_backup_path = 'backups' . DIRECTORY_SEPARATOR . $backup_file_name;
            
            // Path lengkap file tujuan
            $full_backup_path = storage_path('app/' . $relative_backup_path);

            // Hindari `--password=` jika password kosong
            $password_part = empty($password) ? '' : "--password={$password}";

            // Perintah mysqldump
            $dumpCommand = "\"$mysqldumpPath\" --user={$username} {$password_part} --host={$host} --port={$port} {$database}";
            
            // Path tujuan yang harus di-escape dengan benar untuk Windows cmd
            $escaped_filepath = escapeshellarg($full_backup_path);

            // Perintah eksekusi untuk Windows CMD
            $cmd = "cmd.exe /c \"$dumpCommand > $escaped_filepath 2>&1\"";

            // Gunakan shell_exec()
            $output = shell_exec($cmd);
            
            // Cek apakah file berhasil dibuat dan ukurannya tidak nol (berhasil)
            if (!File::exists($full_backup_path) || File::size($full_backup_path) === 0) {
                // Jika file tidak ada atau kosong, artinya GAGAL
                $errorMessage = "Backup gagal dibuat. Output: " . ($output ?? 'No output captured.');
                Log::error("Backup command failed: " . $errorMessage, [
                    'cmd' => $cmd,
                    'output' => $output
                ]);
                throw new \Exception("Backup gagal dibuat. Cek log Laravel untuk detail: Output: (`{$output}`).");
            }

            // Kembalikan path relatif (backups/filename.sql)
            return $relative_backup_path;

        } catch (\Exception $e) {
            Log::error("Backup process failed: " . $e->getMessage());
            throw $e;
        }
    }
}