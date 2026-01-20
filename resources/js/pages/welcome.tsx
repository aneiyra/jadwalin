import AnimatedBackground from '@/components/custom/animated-background';
import { login } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
  const { auth } = usePage<SharedData>().props;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-red-700 to-blue-100 text-center text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
      <Head title="Welcome">
        <link rel="icon" type="image/png" href="/gambar/smkn-logo.png" />
      </Head>

      {/* Animated Background */}
      <AnimatedBackground className="-z-10" />

      {/* Konten utama */}
      <div className="relative z-10 px-6">
        <img
          src="/gambar/smkn-logo.png"
          alt="Logo"
          className="mb-6 h-30 w-30 mx-auto"
        />

        <h1 className="text-4xl font-extrabold sm:text-5xl text-white drop-shadow-lg">
          Selamat Datang di Agenda Kegiatan
        </h1>

        <h1 className="text-4xl font-extrabold sm:text-5xl mt-3 text-white drop-shadow-lg">
          SMK Negeri 1 Cimahi
        </h1>
        
        <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-gray-200">
          Akses informasi jadwal Ekstrakurikuler dan Jurusan dengan mudah, cepat, dan terintegrasi.
        </p>

        <div className="mt-6">
          {auth.user ? (
            <Link
              href="/beranda"
              className="rounded-lg bg-red-600 px-6 py-2 text-sm font-medium text-white shadow hover:bg-red-500 dark:bg-[#EDEDEC] dark:text-[#0a0a0a] dark:hover:bg-[#d9d9d9]"
            >
              Beranda
            </Link>
          ) : (
            <Link
              href={login()}
              className="rounded-lg bg-red-600 px-6 py-3 text-sm font-medium text-white shadow hover:bg-red-500 dark:bg-[#EDEDEC] dark:text-[#0a0a0a] dark:hover:bg-[#d9d9d9]"
            >
              Masuk
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}