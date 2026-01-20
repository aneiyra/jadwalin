<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('dm_kegiatan', function (Blueprint $table) {
            $table->id();
            $table->string('nama_kegiatan');

            // id_tempat (FK ke tabel tempat)
            $table->unsignedBigInteger('id_tempat')->nullable();
            $table->string('peserta_kegiatan');
            $table->string('hari_pelaksanaan');
            $table->date('tanggal_mulai');
            $table->time('waktu_mulai');
            $table->date('tanggal_selesai');
            $table->time('waktu_selesai');
            $table->string('PJ_kegiatan');
            $table->string('kontak_PJ_kegiatan');
            $table->unsignedBigInteger('id_eksjur'); // id_eksjur (FK ke eskul_jurusan)
            $table->string('laporan_akhir')->nullable();
            $table->enum('status', ['diajukan', 'selesai'])->nullable();

            $table->timestamps();
            $table->softDeletes();

            // Foreign Keys
            $table->foreign('id_tempat')->references('id_tempat')->on('tempat')->onDelete('cascade');
            $table->foreign('id_eksjur')->references('id_eksjur')->on('eskul_jurusan')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dm_kegiatan');
    }
};
