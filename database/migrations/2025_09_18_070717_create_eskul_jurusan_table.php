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
        Schema::create('eskul_jurusan', function (Blueprint $table) {
            $table->id('id_eksjur');
            $table->string('nama');
            $table->string('email');
            $table->string('password');
            $table->string('ketua');
            $table->string('kontak_ketua');
            $table->string('pembina')->nullable();
            $table->string('kontak_pembina')->nullable();
            $table->string('foto')->nullable();

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('eskul_jurusan');
    }
};
