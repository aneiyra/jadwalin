import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, router } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Swal from 'sweetalert2';
import { FileDown, Search, FileSpreadsheet, FileText } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Kegiatan {
  nama_kegiatan: string;
  nama_tempat: string;
  peserta_kegiatan: string;
  hari_pelaksanaan: string;
  tanggal_mulai: string;
  waktu_mulai: string;
  tanggal_selesai: string;
  waktu_selesai: string;
  PJ_kegiatan: string;
  kontak_PJ_kegiatan: string;
  id_eksjur: number;
  status?: string;
  laporan_akhir?: string;
}

type DataMasukKegiatan = {
  id_jadwal: number;
  nama_kegiatan: string;
  hari_pelaksanaan: string;
  peserta_kegiatan: string;
  eskul_jurusan?: { nama: string };
  tempat?: { nama: string };
  tanggal_mulai?: string;
  waktu_mulai?: string;
  tanggal_selesai?: string;
  waktu_selesai?: string;
  PJ_kegiatan?: string;
  kontak_PJ_kegiatan?: string;
  id_eksjur?: number;
  status?: string;
  laporan_akhir?: string;
};

interface Props {
  dataMasukKegiatan: {
    data: DataMasukKegiatan[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
  };
  totalKegiatan: number;
  kegiatan?: Kegiatan;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Data Masuk Kegiatan",
    href: "/data-masuk-kegiatan",
  },
];

export default function DataMasukKegiatan({
  dataMasukKegiatan,
  totalKegiatan,
}: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedKegiatan, setSelectedKegiatan] = useState<Kegiatan | null>(
    null
  );

  const monthNames = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember"
];

  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>(now.getFullYear().toString());

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.get(
      "/data-masuk-kegiatan",
      { search: e.target.value },
      { preserveState: true }
    );
  };

  function formatTanggal(tanggalString: string) {
    if (!tanggalString) return "-";
    const date = new Date(tanggalString);
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Data Masuk Kegiatan" />
      <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 text-black dark:text-gray-200 transition-colors">
        <div className="w-full max-w-7xl">
          <h1 className="text-2xl font-bold text-center sm:text-left">
            Data Masuk Jadwal Kegiatan
          </h1>
          <p className="text-red-600 text-center sm:text-left">
            Lihat semua {" "}
            <Link
              href="/data-masuk-kegiatan"
              className="font-bold hover:text-red-600"
            >
              data masuk kegiatan ekstrakurikuler dan jurusan.
            </Link>
          </p>

          {/* Search & Export */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6 mt-6">
          {/* Search + Count */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-2">
              {/* Search */}
              <div className="relative w-full sm:w-[240px] md:w-[260px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Cari Data Masuk Kegiatan..."
                  className="pl-10 rounded-xl shadow-sm w-full"
                  value={search}
                  onChange={handleSearch}
                />
              </div>

              {/* Count */}
              <div className="flex items-baseline sm:ml-2">
                <span className="font-bold text-base">{totalKegiatan}</span>
                <span className="text-base text-red-600 ml-1">Kegiatan</span>
              </div>
            </div>

            {/* Filter + Export */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
              {/* Filter Bulan */}
              <select
                value={selectedMonth}
                onChange={(e) => {
                  setSelectedMonth(e.target.value);
                  router.get(
                    '/data-masuk-kegiatan',
                    { search, month: e.target.value, year: selectedYear },
                    { preserveState: true }
                  );
                }}
                className="rounded px-2 py-1 text-sm border border-gray-300 bg-white text-gray-900 w-full sm:w-auto
                          dark:border-slate-600 dark:bg-slate-800 dark:text-gray-100"
              >
                <option value="">Semua Bulan</option>
                {monthNames.map((m, i) => (
                  <option key={i} value={i + 1}>{m}</option>
                ))}
              </select>

              {/* Filter Tahun */}
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  router.get(
                    '/data-masuk-kegiatan',
                    { search, month: selectedMonth, year: e.target.value },
                    { preserveState: true }
                  );
                }}
                className="rounded px-2 py-1 text-sm border border-gray-300 bg-white text-gray-900 w-full sm:w-auto
                          dark:border-slate-600 dark:bg-slate-800 dark:text-gray-100"
              >
                {Array.from({ length: 5 }).map((_, idx) => {
                  const y = now.getFullYear() - 2 + idx;
                  return <option key={y} value={y}>{y}</option>;
                })}
              </select>

              {/* Export Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-red-600 text-white h-8 text-sm flex items-center gap-1"
                  >
                    <FileDown className="h-4 w-4" />
                    Export
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={async () => {
                      const params = new URLSearchParams();
                      if (selectedMonth) params.append("month", selectedMonth);
                      if (selectedYear) params.append("year", selectedYear);

                      const res = await fetch(`/kegiatan-export-excel?${params.toString()}`);
                      if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download =
                          res.headers.get('Content-Disposition')?.split('filename=')[1]?.replace(/"/g, '') ||
                          'data.xlsx';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                      } else {
                        const data = await res.json();
                        Swal.fire({
                          icon: 'warning',
                          title: 'Gagal Mengunduh',
                          confirmButtonText: "OK",
                          confirmButtonColor: "#dd2d2d",
                          text: data.message || 'Tidak ada data untuk diunduh.',
                        });
                      }
                    }}
                    className="font-semibold text-green-600 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <FileSpreadsheet className="text-green-600" />
                    Unduh Excel
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={async () => {
                      const params = new URLSearchParams();
                      if (selectedMonth) params.append("month", selectedMonth);
                      if (selectedYear) params.append("year", selectedYear);

                      const res = await fetch(`/kegiatan-export-pdf?${params.toString()}`);
                      if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download =
                          res.headers.get('Content-Disposition')?.split('filename=')[1]?.replace(/"/g, '') ||
                          'data_kegiatan.pdf';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                      } else {
                        const data = await res.json();
                        Swal.fire({
                          icon: 'warning',
                          title: 'Gagal Mengunduh',
                          text: data.message || 'Tidak ada data untuk diunduh.',
                        });
                      }
                    }}
                    className="font-semibold text-red-600"
                  >
                    <FileText className="text-red-600" />
                    Unduh PDF
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
        </div>

          {/* Tabel */}
          <div className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden border border-gray-200 dark:border-slate-700">
            <table className="min-w-full text-sm text-black dark:text-gray-200">
             <thead className="bg-red-50 dark:bg-slate-700 text-black dark:text-gray-200 border-b border-gray-200 dark:border-slate-600">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Eskul/Jurusan</th>
                  <th className="px-4 py-3">Nama Kegiatan</th>
                  <th className="px-4 py-3">Tempat</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Laporan Kegiatan</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {dataMasukKegiatan.data.length > 0 ? (
                  dataMasukKegiatan.data.map((item, index) => (
                    <tr
                      key={item.id_jadwal}
                      className="text-center border-b border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <td className="px-4 py-3 text-center">
                        {(dataMasukKegiatan.current_page - 1) * 10 + index + 1}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.eskul_jurusan?.nama ?? "-"}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.nama_kegiatan}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.tempat?.nama ?? "-"}
                      </td>

                      {/* STATUS BADGE DARK MODE */}
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`px-2 py-1 rounded-md text-sm font-semibold
                            ${
                              item.status === "diajukan"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                : item.status === "selesai"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                : "bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-gray-300"
                            }
                          `}
                        >
                          {item.status ?? "-"}
                        </span>
                      </td>

                      {/* LAPORAN KEGIATAN */}
                      <td className="px-4 py-3 text-center">
                        {item.laporan_akhir ? (
                          <a
                            href={item.laporan_akhir}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-600 dark:text-red-400 hover:underline"
                          >
                            Lihat Laporan
                          </a>
                        ) : (
                          <span className="text-gray-600 dark:text-gray-300">
                            Belum ada laporan
                          </span>
                        )}
                      </td>

                      {/* AKSI BUTTON */}
                      <td className="px-4 py-3 text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedKegiatan({
                              nama_kegiatan: item.nama_kegiatan,
                              peserta_kegiatan: item.peserta_kegiatan ?? "-",
                              nama_tempat: item.tempat?.nama ?? "-",
                              hari_pelaksanaan: item.hari_pelaksanaan ?? "-",
                              tanggal_mulai: item.tanggal_mulai ?? "-",
                              waktu_mulai: item.waktu_mulai ?? "-",
                              tanggal_selesai: item.tanggal_selesai ?? "-",
                              waktu_selesai: item.waktu_selesai ?? "-",
                              PJ_kegiatan: item.PJ_kegiatan ?? "-",
                              kontak_PJ_kegiatan: item.kontak_PJ_kegiatan ?? "-",
                              id_eksjur: item.id_eksjur ?? 0,
                              status: item.status ?? "diajukan",
                              laporan_akhir: item.laporan_akhir,
                            });
                            setOpen(true);
                          }}
                          className="
                            dark:border-slate-600 dark:text-gray-200 
                            dark:hover:bg-slate-800 dark:hover:border-slate-500
                          "
                        >
                          Lihat Selengkapnya
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="text-center py-3 text-gray-600 dark:text-gray-300"
                    >
                      Tidak ada data
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* PAGINATION */}
            <div className="flex flex-col md:flex-row justify-between items-center m-4 md:m-6 text-gray-600 dark:text-gray-300 gap-4">

              {/* Sebelumnya */}
              {dataMasukKegiatan.current_page > 1 ? (
                <Link
                  href={dataMasukKegiatan.links[0].url ?? "#"}
                  className="hover:underline text-sm md:text-base dark:hover:text-white"
                >
                  &lt;&lt; Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400"> &lt;&lt; Sebelumnya </span>
              )}

              {/* Nomor halaman */}
              <div className="flex gap-2 overflow-x-auto max-w-full px-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {dataMasukKegiatan.links
                  .filter((link) => !isNaN(Number(link.label)))
                  .map((link, i) => (
                    <Link
                      key={i}
                      href={link.url ?? "#"}
                      className={`
                        px-3 py-1 rounded text-sm whitespace-nowrap
                        ${
                          link.active
                            ? "text-red-600 dark:text-red-400 font-bold"
                            : "hover:bg-gray-200 dark:hover:bg-slate-700"
                        }
                      `}
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>

              {/* Selanjutnya */}
              {dataMasukKegiatan.current_page < dataMasukKegiatan.last_page ? (
                <Link
                  href={
                    dataMasukKegiatan.links[dataMasukKegiatan.links.length - 1].url ??
                    "#"
                  }
                  className="hover:underline text-sm md:text-base dark:hover:text-white"
                >
                  Selanjutnya &gt;&gt;
                </Link>
              ) : (
                <span className="text-gray-400"> Selanjutnya &gt;&gt; </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedKegiatan && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[500px] bg-white dark:bg-slate-800 text-slate-900 dark:text-gray-100 border border-gray-300 dark:border-slate-700">
            <div className="relative">
              <DialogHeader>
                <DialogTitle>Detail Kegiatan</DialogTitle>
                <DialogDescription>
                  Informasi lengkap mengenai kegiatan yang dipilih.
                </DialogDescription>
              </DialogHeader>

              <div
                className={`absolute top-0 right-0 px-2 py-1 rounded-md text-sm font-semibold
                  ${selectedKegiatan?.status === 'diajukan'
                    ? 'bg-yellow-100 text-yellow-800'
                    : selectedKegiatan?.status === 'selesai'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'}
                `}
              >
                {selectedKegiatan?.status ?? '-'}
              </div>

              {/* DETAIL */}
              <div className="mt-4 space-y-2">
                {[
                  { label: "Nama Kegiatan", value: selectedKegiatan.nama_kegiatan },
                  { label: "Peserta", value: selectedKegiatan.peserta_kegiatan },
                  { label: "Tempat", value: selectedKegiatan.nama_tempat },
                  { label: "Hari", value: selectedKegiatan.hari_pelaksanaan },
                  {
                    label: "Tanggal Mulai",
                    value: `${formatTanggal(selectedKegiatan.tanggal_mulai)} - ${selectedKegiatan.waktu_mulai}`,
                  },
                  {
                    label: "Tanggal Selesai",
                    value: `${formatTanggal(selectedKegiatan.tanggal_selesai)} - ${selectedKegiatan.waktu_selesai}`,
                  },
                  {
                    label: "Penanggung Jawab",
                    value: (
                      <span>
                        {selectedKegiatan.PJ_kegiatan} (
                        <a
                          href={`https://wa.me/${selectedKegiatan.kontak_PJ_kegiatan.replace(/^0/, "62")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-600 hover:underline"
                        >
                          {selectedKegiatan.kontak_PJ_kegiatan}
                        </a>
                        )
                      </span>
                    ),
                  },
                  {
                    label: "Laporan Akhir",
                    value: selectedKegiatan.laporan_akhir ? (
                      <a
                        href={selectedKegiatan.laporan_akhir}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-600 hover:underline"
                      >
                        Lihat Laporan
                      </a>
                    ) : (
                      "Belum ada laporan"
                    ),
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[150px_minmax(0,1fr)] gap-2 text-sm"
                  >
                    <span className="font-bold">{item.label}</span>
                    <span>: {item.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <Button onClick={() => setOpen(false)} className="bg-red-600 dark:text-white">
                  Tutup
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </AppLayout>
  );
}