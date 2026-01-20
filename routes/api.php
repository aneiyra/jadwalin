<?php

use App\Http\Controllers\android\EskulJurusanController;
use App\Http\Controllers\android\KegiatanController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\android\LoginController;
use App\Http\Controllers\android\ProfilController;

// login android
Route::post('/login', [LoginController::class, 'login']);

// ambil daftar eskul
Route::get('/eskul/{id}', [EskulJurusanController::class, 'show']);

// ambil daftar jadwal
Route::post('/jadwal/list', [KegiatanController::class, 'index']);

// tambah pengajuan jadwal
Route::post('/jadwal/tambah', [KegiatanController::class, 'store']);

// daftar tempat (untuk dropdown form pengajuan)
Route::get('/tempat', [KegiatanController::class, 'tempatList']);

// daftar hari untuk dropdown
Route::get('/hari', [KegiatanController::class, 'hariList']);

// update kegiatan
Route::post('/jadwal/update/{id}', [KegiatanController::class, 'update']);

// bentrok update
Route::get('/cek-bentrok', [KegiatanController::class, 'cekBentrok']);

// ambil data user
Route::get('profil/{id}', [ProfilController::class, 'getProfil']);

// edit data user
Route::post('profil/update/{id}', [ProfilController::class, 'updateProfil']);

// upload laporan PDF dan update status jadi 'selesai'
Route::post('/kegiatan/upload-laporan', [KegiatanController::class, 'uploadLaporan']);

// ambil laporan
Route::get('/laporan/{filename}', [App\Http\Controllers\android\KegiatanController::class, 'getLaporan']);
