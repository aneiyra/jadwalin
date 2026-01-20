import { useState } from "react";
import { usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Swal from "sweetalert2";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowUpDown,
  Download,
  FileDown,
  CirclePlus,
  Search,
  View,
  Edit,
  Trash,
  Eye,
  EyeOff,
} from "lucide-react";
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

type EskulJurusan = {
  id_eksjur: number;
  nama: string;
  ketua: string;
  kontak_ketua: string;
  pembina: string;
  kontak_pembina: string;
  foto: string;
  email: string;
  password_asli: string;
};

interface Props {
  eskulJurusan: Pagination<EskulJurusan>;
  totalEskul: number;
  auth: {
    user: {
      id: number;
      name: string;
      email: string;
      role: string;
    };
  };
}

interface InertiaPageProps {
  auth: {
    user: {
      id: number;
      name: string;
      email: string;
      role: string;
    };
  };
}

interface Pagination<T> {
  data: T[];
  current_page: number;
  last_page: number;
  links: { url: string | null; label: string; active: boolean }[];
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Ekstrakurikuler dan Jurusan",
    href: "/eskul-jurusan",
  },
];

export default function EskulJurusan({ eskulJurusan, totalEskul }: Props) {
  // search
  const [search, setSearch] = useState("");
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.get("/eskul-jurusan", { search: e.target.value }, { preserveState: true });
  };

  // admin role:edit password
  const { auth } = usePage<{ auth: InertiaPageProps["auth"] }>().props;
  const role = auth.user.role;

  // showing
  const { props } = usePage();
  const [perPage, setPerPage] = useState(
    new URLSearchParams(window.location.search).get("per_page") || "10"
  );
  const handlePerPageChange = (value: string) => {
    setPerPage(value);
    router.get(
      "/eskul-jurusan",
      { search, per_page: value },
      { preserveState: true, replace: true }
    );
  };

  // view modal
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState<EskulJurusan | null>(null);
  const [showModal, setShowModal] = useState(false);

  const openViewModal = (item: EskulJurusan) => {
    setViewData(item);
    setShowViewModal(true);
  };

  // hidden password
  const [showPassword, setShowPassword] = useState(false);

  // edit modal form
  const [formData, setFormData] = useState<{
    id: number | null;
    nama: string;
    ketua: string;
    kontak_ketua: string;
    email: string;
    pembina: string;
    kontak_pembina: string;
    foto: File | null;
    password_asli: string;
  }>({
    id: null,
    nama: "",
    ketua: "",
    kontak_ketua: "",
    email: "",
    pembina: "",
    kontak_pembina: "",
    foto: null,
    password_asli: "",
  });

  // update data
  const openEditModal = (item: EskulJurusan) => {
    setFormData({
      id: item.id_eksjur,
      nama: item.nama,
      ketua: item.ketua,
      kontak_ketua: item.kontak_ketua,
      pembina: item.pembina,
      kontak_pembina: item.kontak_pembina,
      email: item.email ?? "",
      foto: null,
      password_asli: item.password_asli,
    });
    setShowModal(true);
  };

  const handleUpdate = () => {
    if (!formData.id) return;

    router.post(
      `/eskul-jurusan/${formData.id}`,
      {
        _method: "put",
        nama: formData.nama,
        ketua: formData.ketua,
        kontak_ketua: formData.kontak_ketua,
        email: formData.email,
        pembina: formData.pembina,
        kontak_pembina: formData.kontak_pembina,
        foto: formData.foto,
        password: formData.password_asli,
      },
      {
        forceFormData: true,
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
        onError: (err) => {
          console.error(err);
          Swal.fire("Error", "Gagal update data", "error");
        },
      }
    );
  };

  // delete data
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
        router.delete(`/eskul-jurusan/${id}`, {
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
      <Head title="Data Ekstrakurikuler dan Jurusan" />

      <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 transition-colors">

        <div className="w-full max-w-7xl">

          <h1 className="text-2xl font-bold text-center sm:text-left text-slate-900 dark:text-gray-100">
            Data Ekstrakurikuler dan Jurusan
          </h1>

          <p className="text-red-600 text-center sm:text-left">
            Lihat semua data{" "}
            <Link
              href="/eskul-jurusan"
              className="font-bold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              ekstrakurikuler dan jurusan.
            </Link>
          </p>

          {/* Search Container */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 mt-6">

            {/* SEARCH */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Cari Ekstrakurikuler..."
                  className="pl-10 rounded-xl shadow-sm w-full bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-slate-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  value={search}
                  onChange={handleSearch}
                />
              </div>

              <div className="flex items-baseline sm:ml-2">
                <span className="font-bold text-base text-slate-900 dark:text-gray-100">
                  {totalEskul}
                </span>
                <span className="text-base text-red-600 dark:text-red-400 ml-1">
                  Eskul/Jurusan
                </span>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-3">

              {/* PER PAGE */}
              <div className="flex items-center gap-2">
                <span className="text-gray-600 dark:text-gray-300 text-sm">
                  Tampilkan:
                </span>
                <Select value={perPage} onValueChange={handlePerPageChange}>
                  <SelectTrigger className="w-[80px] h-8 text-sm bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-slate-900 dark:text-gray-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-slate-800 border dark:border-slate-700 text-slate-900 dark:text-gray-100">
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* ADD */}
              <Link href="/tambah-eskul-jurusan" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-8 text-sm bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-slate-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700"
                >
                  <CirclePlus className="mr-2 h-4 w-4" />
                  Tambah Data Eskul
                </Button>
              </Link>

            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700">

            <table className="w-full text-sm text-slate-900 dark:text-gray-100">
              <thead className="bg-red-50 dark:bg-slate-700/60 border-b border-gray-200 dark:border-slate-700 text-slate-900 dark:text-gray-100 text-center">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Ekstrakurikuler/Jurusan</th>
                  <th className="px-4 py-3">Nama Ketua</th>
                  <th className="px-4 py-3">Kontak Ketua</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {eskulJurusan.data.length > 0 ? (
                  eskulJurusan.data.map((item, index) => (
                    <tr
                      key={item.id_eksjur}
                      className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                    >
                      <td className="px-4 py-3 text-center">
                        {(eskulJurusan.current_page - 1) * (parseInt(perPage) || 10) +
                          index +
                          1}
                      </td>
                      <td className="px-4 py-3">{item.nama}</td>
                      <td className="px-4 py-3 text-center">{item.ketua}</td>
                      <td className="px-4 py-3 text-center">{item.kontak_ketua}</td>

                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-2">
                          {/* View */}
                          <button
                            onClick={() => openViewModal(item)}
                            className="p-1 rounded-lg text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition"
                          >
                            <View className="w-5 h-5" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-1 rounded-lg text-amber-500 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition"
                          >
                            <Edit className="w-5 h-5" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(item.id_eksjur)}
                            className="p-1 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 transition"
                          >
                            <Trash className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-4 text-center text-gray-600 dark:text-gray-300"
                    >
                      Tidak ada data
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex flex-col md:flex-row justify-between items-center m-4 md:m-6 text-gray-700 dark:text-gray-300 gap-4">

              {/* Prev */}
              {eskulJurusan.current_page > 1 ? (
                <Link
                  href={eskulJurusan.links[0].url ?? "#"}
                  className="hover:underline text-sm md:text-base"
                >
                  &lt;&lt; Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600 text-sm md:text-base">
                  &lt;&lt; Sebelumnya
                </span>
              )}

              {/* Links */}
              <div className="flex gap-2 overflow-x-auto max-w-full px-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">

                {eskulJurusan.links
                  .filter((link) => !isNaN(Number(link.label)))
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

              {/* Next */}
              {eskulJurusan.current_page < eskulJurusan.last_page ? (
                <Link
                  href={
                    eskulJurusan.links[eskulJurusan.links.length - 1].url ?? "#"
                  }
                  className="hover:underline text-sm md:text-base"
                >
                  Selanjutnya &gt;&gt;
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600 text-sm md:text-base">
                  Selanjutnya &gt;&gt;
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal VIEW */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="sm:max-w-[500px] bg-white dark:bg-slate-800 text-slate-900 dark:text-gray-100 border border-gray-300 dark:border-slate-700">
          <div className="relative">
            <DialogHeader>
              <DialogTitle className="text-slate-900 dark:text-gray-100">
                Detail Eskul / Jurusan
              </DialogTitle>
              <DialogDescription className="text-gray-600 dark:text-gray-300">
                Informasi lengkap mengenai data yang dipilih.
              </DialogDescription>
            </DialogHeader>

            {/* FOTO */}
            {viewData?.foto && (
              <div className="flex justify-center mt-4">
                <img
                  src={`/storage/${viewData.foto}`}
                  alt={viewData.nama}
                  className="w-24 h-24 rounded-full object-cover border shadow-sm border-gray-300 dark:border-slate-700"
                />
              </div>
            )}

            {/* DETAIL */}
            <div className="mt-4 space-y-2">
              {[
                { label: "Nama", value: viewData?.nama },
                { label: "Email", value: viewData?.email },

                {
                  label: "Kata sandi",
                  value: (
                    <div className="inline-flex items-center gap-2">
                      {showPassword ? viewData?.password_asli || "-" : "••••••••"}

                      {viewData?.password_asli && (
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400 transition"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  ),
                },

                { label: "Pembina", value: viewData?.pembina || "-" },
                {
                  label: "Kontak Pembina",
                  value: viewData?.kontak_pembina ? (
                    <a
                      href={`https://wa.me/${viewData.kontak_pembina.replace(
                        /^0/,
                        "62"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 dark:text-red-400 hover:underline hover:text-red-800 dark:hover:text-red-300"
                    >
                      {viewData.kontak_pembina}
                    </a>
                  ) : (
                    "-"
                  ),
                },

                { label: "Ketua", value: viewData?.ketua || "-" },
                {
                  label: "Kontak Ketua",
                  value: viewData?.kontak_ketua ? (
                    <a
                      href={`https://wa.me/${viewData.kontak_ketua.replace(
                        /^0/,
                        "62"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 dark:text-red-400 hover:underline"
                    >
                      {viewData.kontak_ketua}
                    </a>
                  ) : (
                    "-"
                  ),
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[150px_minmax(0,1fr)] gap-2 text-sm"
                >
                  <span className="font-bold text-slate-900 dark:text-gray-100">
                    {item.label}
                  </span>
                  <span className="text-slate-800 dark:text-gray-200">
                    : {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <Button
                onClick={() => setShowViewModal(false)}
                className="bg-red-600 hover:bg-red-700 text-white dark:bg-red-700 dark:hover:bg-red-600"
              >
                Tutup
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal UPDATE */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-lg bg-white dark:bg-slate-800 p-6 shadow-lg mx-4 sm:mx-0 max-h-[90vh] overflow-y-auto border border-gray-300 dark:border-slate-700">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-gray-100">
              Edit Data Eskul Jurusan
            </h2>

            <div className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Nama
                </label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) =>
                    setFormData({ ...formData, nama: e.target.value })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>

              {role === "super-admin" && (
                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password_asli}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          password_asli: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100 pr-10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-2 flex items-center text-gray-600 dark:text-gray-300"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Nama Pembina
                </label>
                <input
                  type="text"
                  value={formData.pembina}
                  onChange={(e) =>
                    setFormData({ ...formData, pembina: e.target.value })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Kontak Pembina
                </label>
                <input
                  type="text"
                  value={formData.kontak_pembina}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      kontak_pembina: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Nama Ketua
                </label>
                <input
                  type="text"
                  value={formData.ketua}
                  onChange={(e) =>
                    setFormData({ ...formData, ketua: e.target.value })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-gray-100">
                  Kontak Ketua
                </label>
                <input
                  type="text"
                  value={formData.kontak_ketua}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      kontak_ketua: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-slate-900 dark:text-gray-100"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="rounded bg-gray-300 dark:bg-slate-600 px-4 py-2 text-sm text-slate-900 dark:text-gray-100 hover:bg-gray-400 dark:hover:bg-slate-500"
              >
                Batal
              </button>
              <button
                onClick={handleUpdate}
                className="rounded bg-red-600 dark:bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-700 dark:hover:bg-red-600"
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