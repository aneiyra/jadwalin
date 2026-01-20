<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AktivitasAdminController;
use App\Http\Controllers\BackupController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DMKegiatanController;
use App\Http\Controllers\EskulJurusanController;
use App\Http\Controllers\TempatController;
use App\Models\DatabaseBackupModel;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// -------------------------------- L A N D I N G P A G E --------------------------------
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');


// ------------------------------------- B E R A N D A -------------------------------------
Route::get('/beranda', [DashboardController::class, 'index'])->name('dashboard');

Route::get('jadwal-kegiatan', function () {
    return Inertia::render('jadwal-kegiatan');
})->name('jadwal-kegiatan');


// ------------------------------------- TEMPAT -------------------------------------
Route::get('tempat', [TempatController::class, 'index'])->name('tempat');
Route::put('/tempat/{id}', [TempatController::class, 'update'])
    ->name('tempat.update');
Route::delete('/tempat/{id}', [TempatController::class, 'destroy'])
    ->name('tempat.destroy');
Route::post('/tempat', [TempatController::class, 'store'])
->name('tempat.store');


// ---------------------------------- DATA MASUK KEGIATAN ----------------------------------
Route::get('data-masuk-kegiatan', [DMKegiatanController::class, 'index'])
    ->name('data-masuk-kegiatan');
Route::put('/data-masuk-kegiatan/{id}', [EskulJurusanController::class, 'update'])
    ->name('data-masuk-kegiatan.update');
Route::delete('/data-masuk-kegiatan/{id}', [EskulJurusanController::class, 'destroy'])
    ->name('data-masuk-kegiatan.destroy');
Route::get('/kegiatan-export-excel', [DMKegiatanController::class, 'exportExcel'])
    ->name('kegiatan.export.excel');
Route::get('/kegiatan-export-pdf', [DMKegiatanController::class, 'exportPdf'])
    ->name('kegiatan.export.pdf');


// ------------------------------------- ESKUL JURUSAN -------------------------------------
Route::get('/eskul-jurusan', [EskulJurusanController::class, 'index'])
    ->name('eskul-jurusan');
Route::put('/eskul-jurusan/{id}', [EskulJurusanController::class, 'update'])
    ->name('eskul-jurusan.update');
Route::delete('/eskul-jurusan/{id}', [EskulJurusanController::class, 'destroy'])
    ->name('eskul-jurusan.destroy');
Route::post('/eskul-jurusan', [EskulJurusanController::class, 'store'])
    ->name('eskul-jurusan.store');
Route::get('tambah-eskul-jurusan', function () {
    return Inertia::render('tambah-eskul-jurusan');
})->name('tambah-eskul-jurusan');


// ------------------------------------- A D M I N  P A G E -------------------------------------
Route::get('/admin', [AdminController::class, 'index'])
    ->name('admin');
Route::get('tambah-admin', function () {
    return Inertia::render('tambah-admin');
})->name('tambah-admin');
Route::post('/admin', [AdminController::class, 'store'])
    ->name('admin.store');
Route::put('/admin/{id}', [AdminController::class, 'update'])
    ->name('admin.update');
Route::delete('/admin/{id}', [AdminController::class, 'destroy'])
    ->name('admin.destroy');


// ------------------------------------- A K T I V I T A S  A D M I N -------------------------------------
Route::get('/aktivitas-admin', [AktivitasAdminController::class, 'index'])
    ->name('aktivitas-admin');


// ------------------------------------- B A C K U P D A T A B A S E-------------------------------------

Route::get('/cadangkan-database', [BackupController::class, 'index']);
Route::post('/backup', [BackupController::class, 'backup']);
Route::post('/delete-backup', [BackupController::class, 'deleteBackup']);

// FIX 1: Arahkan ke method controller yang membaca dari filesystem
Route::get('/get-backups', [BackupController::class, 'getBackups']); 

// FIX 2: Arahkan ke method controller yang sudah memiliki logic keamanan path
Route::get('/download-backup/{path}', [BackupController::class, 'downloadBackup']);

Route::get('/download-backup/{file}', function($file) {
    return response()->download(storage_path("app/$file"));
});

// ------------------------------------- E X P O R T -------------------------------------
Route::get('/eskul-jurusan-export-excel', [EskulJurusanController::class, 'exportExcel']);
Route::get('/eskul-jurusan-export-pdf', [EskulJurusanController::class, 'exportPdf']);
Route::get('/admin-export-excel', [AdminController::class, 'exportExcel']);
Route::get('/admin-export-pdf', [AdminController::class, 'exportPdf']);

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';


Route::get('/test-backup', function () {
    $database = config('database.connections.mysql.database');
    $username = config('database.connections.mysql.username');
    $password = config('database.connections.mysql.password');
    $host     = config('database.connections.mysql.host');
    $port     = config('database.connections.mysql.port');

    $mysqldumpPath = 'D:\xampp\mysql\bin\mysqldump.exe';

    $backup_file_path = storage_path("app/test_backup.sql");

    $cmd = "\"$mysqldumpPath\" --user=$username --password=$password --host=$host --port=$port $database > \"$backup_file_path\"";

    exec($cmd, $output, $result);

    return [
        'result' => $result,
        'output' => $output,
        'file_exists' => file_exists($backup_file_path),
    ];
});
