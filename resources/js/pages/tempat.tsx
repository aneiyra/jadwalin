import { useState } from "react";
import { usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, router } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Swal from "sweetalert2";
import { FileDown, CirclePlus, Search, Trash, Edit } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Tempat = {
  id_tempat: number;
  nama: string;
};

interface Props {
  tempat: {
    data: Tempat[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
  };
  totalTempat: number;
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Data Tempat Kegiatan',
    href: "/tempat"
  },
];

export default function Tempat({ totalTempat, tempat }: Props) {
  // showing
  const { props } = usePage();
  const [perPage, setPerPage] = useState(
    new URLSearchParams(window.location.search).get("per_page") || "10"
  );
  const handlePerPageChange = (value: string) => {
    setPerPage(value);
    router.get(
      "/tempat",
      { search, per_page: value },
      { preserveState: true, replace: true }
    );
  };

  // edit data
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<{ id: number | null; nama: string }>({ id: null, nama: "" });
  const [newTempat, setNewTempat] = useState("");

  // search
  const [search, setSearch] = useState("");
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.get("/tempat", { search: e.target.value }, { preserveState: true });
  };

  const openEditModal = (item: Tempat) => {
    setFormData({ id: item.id_tempat, nama: item.nama });
    setShowModal(true);
  };

  const handleCreate = () => {
    if (!newTempat.trim()) {
      Swal.fire("Error", "Nama tempat wajib diisi", "error");
      return;
    }
    router.post(
      "/tempat",
      { nama: newTempat },
      {
        preserveScroll: true,
        onSuccess: () => {
          setOpen(false);
          setNewTempat("");
          Swal.fire({
            title: "Berhasil",
            text: "Tempat berhasil ditambahkan.",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#dd2d2d",
          });
        },
        onError: () => {
          Swal.fire("Error", "Gagal menambah data", "error");
        },
      }
    );
  };

  const handleUpdate = () => {
    if (!formData.id) return;
    router.put(
      `/tempat/${formData.id}`,
      { nama: formData.nama },
      {
        preserveScroll: true,
        onSuccess: () => {
          setShowModal(false);
          Swal.fire({
            title: "Berhasil",
            text: "Data berhasil diperbarui.",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#dd2d2d",
          });
        },
        onError: () => {
          Swal.fire("Error", "Gagal update data", "error");
        },
      }
    );
  };

  const handleDelete = (id: number) => {
    Swal.fire({
      title: "Yakin mau hapus?",
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        router.delete(`/tempat/${id}`, {
          preserveScroll: true,
          onSuccess: () => {
            Swal.fire({
              title: "Terhapus",
              text: "Data berhasil dihapus.",
              icon: "success",
              confirmButtonText: "OK",
              confirmButtonColor: "#dd2d2d",
            });
          },
          onError: () => {
            Swal.fire("Error", "Gagal hapus data", "error");
          },
        });
      }
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Data Tempat Kegiatan" />

      {/* CONTAINER */}
      <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 text-black dark:text-gray-200 transition-colors">
        <div className="w-full max-w-7xl">
          <h1 className="text-2xl font-bold text-center sm:text-left text-black dark:text-white">
            Data Tempat Kegiatan
          </h1>
          <p className="text-red-600 dark:text-red-400 text-center sm:text-left">
            Lihat semua{" "}
            <Link href="/tempat" className="font-bold hover:text-red-600 dark:hover:text-red-300">
              data tempat kegiatan.
            </Link>
          </p>

          {/* Search & Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 mt-6">
            {/* Kiri */}
            <div className="w-full md:w-1/3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="relative w-full sm:w-[260px] md:w-[280px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300 h-4 w-4" />
                <Input
                  placeholder="Cari Tempat Kegiatan.."
                  className="pl-10 rounded-xl shadow-sm w-full bg-white dark:bg-slate-800 text-black dark:text-gray-200 border-gray-300 dark:border-slate-700"
                  value={search}
                  onChange={handleSearch}
                />
              </div>
              <div className="flex items-baseline sm:ml-2">
                <span className="font-bold text-base text-black dark:text-white">{totalTempat}</span>
                <span className="text-base text-red-600 dark:text-red-400 ml-1">Tempat</span>
              </div>
            </div>

            {/* Kanan */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 dark:text-gray-300 text-sm">Tampilkan:</span>
                <Select value={perPage} onValueChange={handlePerPageChange}>
                  <SelectTrigger className="w-[80px] h-8 text-sm bg-white dark:bg-slate-800 text-black dark:text-gray-200 border-gray-300 dark:border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-slate-800 text-black dark:text-gray-200 border-gray-300 dark:border-slate-700">
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                onClick={() => setOpen(true)}
                className="w-full sm:w-auto h-8 text-sm bg-white dark:bg-slate-800 text-black dark:text-gray-200 border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700"
              >
                <CirclePlus className="mr-2 h-4 w-4" />
                Tambah Tempat
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700">
            <table className="w-full text-sm text-black dark:text-gray-200">
              <thead className="bg-red-50 dark:bg-slate-700 text-black dark:text-gray-200 text-sm text-center border-b border-gray-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Tempat Kegiatan</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {tempat.data.length > 0 ? (
                  tempat.data.map((item, index) => (
                    <tr key={item.id_tempat} className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                      <td className="px-4 py-3 text-center">{(tempat.current_page - 1) * parseInt(perPage) + index + 1}</td>
                      <td className="px-4 py-3">{item.nama}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-2">
                          {/* Edit */}
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-1 rounded-lg text-amber-500 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-slate-600 transition-colors duration-200"
                            title="Edit"
                          >
                            <Edit className="w-5 h-5" />
                          </button>

                          {/* Hapus */}
                          <button
                            onClick={() => handleDelete(item.id_tempat)}
                            className="p-1 rounded-lg text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-slate-600 transition-colors duration-200"
                            title="Hapus"
                          >
                            <Trash className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-center">
                      Tidak ada data
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex flex-col md:flex-row justify-between items-center m-4 md:m-6 text-gray-600 dark:text-gray-300 gap-4">
              {/* Sebelum */}
              {tempat.current_page > 1 ? (
                <Link href={tempat.links[0].url ?? "#"} className="hover:underline hover:text-red-600 dark:hover:text-red-400">
                  &lt;&lt; Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600">&lt;&lt; Sebelumnya</span>
              )}

              {/* Nomor */}
              <div className="flex gap-2 overflow-x-auto max-w-full px-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {tempat.links
                  .filter(link => !isNaN(Number(link.label)))
                  .map((link, i) => (
                    <Link
                      key={i}
                      href={link.url ?? "#"}
                      className={`px-3 py-1 rounded ${
                        link.active
                          ? "text-red-600 dark:text-red-400 font-bold"
                          : "hover:bg-gray-200 dark:hover:bg-slate-700"
                      } text-sm whitespace-nowrap`}
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>

              {/* Sesudah */}
              {tempat.current_page < tempat.last_page ? (
                <Link
                  href={tempat.links[tempat.links.length - 1].url ?? "#"}
                  className="hover:underline hover:text-red-600 dark:hover:text-red-400"
                >
                  Selanjutnya &gt;&gt;
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600">Selanjutnya &gt;&gt;</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Tambah */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-lg bg-white dark:bg-slate-800 p-6 shadow-lg mx-4 sm:mx-0 text-black dark:text-gray-200">
            <h2 className="mb-4 text-lg font-semibold">Tambah Tempat Kegiatan</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black dark:text-gray-200">Nama Tempat</label>
                <input
                  type="text"
                  value={newTempat}
                  onChange={(e) => setNewTempat(e.target.value)}
                  className="mt-1 w-full rounded border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-black dark:text-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="rounded bg-gray-300 dark:bg-slate-600 px-4 py-2 text-sm text-black dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-slate-500"
              >
                Batal
              </button>
              <button
                onClick={handleCreate}
                className="rounded bg-red-600 dark:bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800 dark:hover:bg-red-600"
              >
                Tambah
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Update */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-lg bg-white dark:bg-slate-800 p-6 shadow-lg mx-4 sm:mx-0 text-black dark:text-gray-200">
            <h2 className="mb-4 text-lg font-semibold">Edit Data Tempat Kegiatan</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black dark:text-gray-200">Nama Tempat</label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="mt-1 w-full rounded border border-red-600 dark:border-red-500 bg-white dark:bg-slate-700 text-black dark:text-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="rounded bg-gray-300 dark:bg-slate-600 px-4 py-2 text-sm text-black dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-slate-500"
              >
                Batal
              </button>
              <button
                onClick={handleUpdate}
                className="rounded bg-red-600 dark:bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800 dark:hover:bg-red-600"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
