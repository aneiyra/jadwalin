import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUpDown, Download, FileDown} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, } from "@/components/ui/dialog";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Jadwal Kegiatan',
        href: "/jadwal-kegiatan"
    },
];

export default function JadwalKegiatan() {
  const [open, setOpen] = useState(false);
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Jadwal Kegiatan" />
      <div className="p-6">
        <h1 className="text-2xl font-bold">Jadwal Kegiatan</h1>
        <p className="text-blue-600">
            Liat semua jadwal kegiatan{" "}
            <Link
                href="/eskul-jurusan"
                className="font-bold hover:text-blue-600"
            >
                ekstrakurikuler dan jurusan.
            </Link>
        </p>

        {/* Search, Sort, Export */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 mb-6 mt-6">
            <div className="flex items-center gap-2 w-full md:w-1/3">
            <Input placeholder="Cari Jadwal Kegiatan.." className="rounded-xl shadow-sm" />
            <div className="flex items-baseline gap-1 p-2">
                <span className="font-bold text-lg text-black">280</span>
                <span className="text-lg text-blue-600">Jadwal</span>
            </div>
            </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Showing:</span>
              <Select defaultValue="10">
                <SelectTrigger className="w-[80px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline">
                <ArrowUpDown className="mr-2 h-4 w-4" />
                Sort: default
            </Button>

            <Button className="bg-blue-600 text-white">
                <FileDown className="h-4 w-4" />
                Export
            </Button>
          </div>
        </div>

        {/* Tabel Data Esktrakurikuler dan Jurusan */}
         <div className="overflow-x-auto bg-white rounded-2xl shadow-sm">
          <table className="w-full text-sm text-gray-600">
            <thead className="bg-white text-gray-400 text-sm text-center">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama Kegiatan</th>
                <th className="px-4 py-3">Peserta Kegiatan</th>
                <th className="px-4 py-3">Tempat Pelaksanaan</th>
                <th className="px-4 py-3">Hari Pelaksanaan</th>
                <th className="px-4 py-3">Nama Penanggung Jawab Kegiatan</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* contoh baris kosong, nanti diisi data dari backend */}
              <tr>
                <td className="px-4 py-3 text-center">1</td>
                <td className="px-4 py-3">-</td>
                <td className="px-4 py-3">-</td>
                <td className="px-4 py-3">-</td>
                <td className="px-4 py-3">-</td>
                <td className="px-4 py-3">-</td><td className="px-4 py-3 text-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setOpen(!open)}
                  >
                    Lihat Selengkapnya
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>

            {/* Pagination */}
            <div className="flex justify-between items-center m-10 text-gray-600">
                <button className="hover:underline">&lt;&lt; Sebelumnya</button>
                <div className="flex gap-6">
                    <button>01</button>
                    <button>02</button>
                    <button className="text-blue-600 font-bold">03</button>
                    <button>04</button>
                    <span>...</span>
                    <button>12</button>
                </div>
                <button className="hover:underline">Selanjutnya &gt;&gt;</button>
                </div>
            </div>        
      </div>

        {/* Popup Modal */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Detail Kegiatan</DialogTitle>
              <DialogDescription>
                Informasi lengkap mengenai kegiatan yang dipilih.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <p><strong>Nama Kegiatan    :</strong> Lomba Basket</p>
              <p><strong>Peserta          :</strong> Siswa Kelas X-XII</p>
              <p><strong>Tempat           :</strong> Lapangan Utama</p>
              <p><strong>Hari             :</strong> Sabtu</p>
              <p><strong>Penanggung Jawab :</strong> Bapak Andi</p>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setOpen(false)} className="bg-blue-600">Tutup</Button>
            </div>
          </DialogContent>
        </Dialog>
    </AppLayout>
    
  );
}
