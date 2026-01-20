<?php

namespace App\Jobs;

use App\Concerns\BackupDatabase;
use App\Events\BackupCompleted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class ProcessDbBackup implements ShouldQueue
{
    use Queueable, BackupDatabase;

    public function __construct(public int $user_id) {}

    public function handle(): void
    {
        $relative_file_path = null;

        try {
            // Lakukan backup. performBackup mengembalikan path relatif
            $relative_file_path = $this->performBackup($this->user_id);

            // Broadcast notifikasi sukses
            broadcast(new BackupCompleted($this->user_id, "Backup selesai! File: " . $relative_file_path, $relative_file_path));

        } catch (\Exception $e) {
            Log::error("ProcessDbBackup failed for user {$this->user_id}: " . $e->getMessage());
            // Broadcast notifikasi gagal
            broadcast(new BackupCompleted($this->user_id, "Backup gagal: ".$e->getMessage(), $relative_file_path));
        }
    }
}