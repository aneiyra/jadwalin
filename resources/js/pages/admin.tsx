import { useState } from "react";
import { usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, router } from "@inertiajs/react";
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
  Trash,
  Edit,
  EyeOff,
  Eye,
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

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Data Admin",
    href: "/admin",
  },
];

interface UserItem {
  id: number;
  name: string;
  email: string;
  password_asli: string;
  role: string;
}

interface UsersPaginate {
  data: UserItem[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
  links: { url: string | null; label: string; active: boolean }[];
}

interface AdminProps {
  users: UsersPaginate;
  filters?: { search?: string; per_page?: number };
  totalAdmin: number;
}

function ShowHidePassword({ password }: { password: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex items-center justify-center gap-1">
      <input
        type={show ? "text" : "password"}
        readOnly
        value={password || ""}
        className="text-center border border-gray-300 dark:border-slate-700 rounded-md px-2 py-1 w-32 text-sm bg-white dark:bg-slate-800 text-black dark:text-gray-200"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="p-1 text-gray-500 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

export default function Admin({ users, filters, totalAdmin }: AdminProps) {
  const { props } = usePage();
  const [perPage, setPerPage] = useState(
    new URLSearchParams(window.location.search).get("per_page") || "10"
  );

  const handlePerPageChange = (value: string) => {
    setPerPage(value);
    router.get(
      "/admin",
      { search, per_page: value },
      { preserveState: true, replace: true }
    );
  };

  const [search, setSearch] = useState(filters?.search ?? "");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState<UserItem | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.get(
      "/admin",
      { search: e.target.value, per_page: perPage },
      { preserveState: true }
    );
  };

  const openEditModal = (user: UserItem) => {
    setEditData(user);
    setIsEditOpen(true);
  };

  const handleUpdate = () => {
    if (!editData) return;
    router.put(
      `/admin/${editData.id}`,
      { ...editData },
      {
        preserveScroll: true,
        onSuccess: () => {
          setIsEditOpen(false);
          Swal.fire({
            title: "Berhasil",
            text: "Data admin berhasil diperbaharui.",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#dd2d2d",
          });
        },
        onError: () => {
          Swal.fire(
            "Gagal",
            "Terjadi kesalahan saat menyimpan perubahan",
            "error"
          );
        },
      }
    );
  };

  const handleDelete = (id: number, name: string) => {
    Swal.fire({
      title: "Yakin mau hapus?",
      text: `Admin "${name}" akan dihapus permanen!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        router.delete(`/admin/${id}`, {
          preserveScroll: true,
          onSuccess: () => {
            Swal.fire({
              title: "Terhapus",
              text: "Data admin berhasil dihapus.",
              icon: "success",
              confirmButtonText: "OK",
              confirmButtonColor: "#dd2d2d",
            });
          },
          onError: () => {
            Swal.fire("Error", "Gagal hapus data admin", "error");
          },
        });
      }
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Data Admin" />

      <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 text-black dark:text-gray-200 transition-colors">
        <div className="w-full max-w-7xl">
          <h1 className="text-2xl font-bold text-center sm:text-left text-black dark:text-white">
            Data Admin
          </h1>

          <p className="text-red-600 dark:text-red-400 text-center sm:text-left">
            Lihat semua{" "}
            <Link
              href="/admin"
              className="font-bold hover:text-red-700 dark:hover:text-red-300"
            >
              data admin.
            </Link>
          </p>

          {/* Search Section */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 mb-6 mt-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-1/3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 h-4 w-4" />
                <Input
                  placeholder="Cari Data Admin..."
                  className="pl-10 rounded-xl shadow-sm w-full bg-white dark:bg-slate-800 text-black dark:text-gray-200 border-gray-300 dark:border-slate-700"
                  value={search}
                  onChange={handleSearch}
                />
              </div>

              <div className="flex items-baseline gap-1">
                <span className="font-bold text-base text-black dark:text-white">
                  {totalAdmin}
                </span>
                <span className="text-base text-red-600 dark:text-red-400">
                  admin
                </span>
              </div>
            </div>

            {/* Per page + Tambah */}
            <div className="flex flex-wrap justify-end gap-2">
              <div className="flex items-center gap-1">
                <span className="text-gray-500 dark:text-gray-400 text-sm">
                  Tampilkan:
                </span>

                <Select value={perPage} onValueChange={handlePerPageChange}>
                  <SelectTrigger className="w-[80px] h-8 text-sm bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-black dark:text-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-slate-800 dark:text-gray-200">
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Link href="/tambah-admin">
                <Button
                  variant="outline"
                  className="h-8 text-sm bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700 text-black dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                >
                  <CirclePlus className="mr-1 h-4 w-4" />
                  Tambah Admin
                </Button>
              </Link>
            </div>
          </div>

          {/* TABLE */}
          <div className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-sm overflow-hidden border border-gray-200 dark:border-slate-700">
            <div className="w-full overflow-x-auto">
              <table className="min-w-full text-sm text-black dark:text-gray-200">
                <thead className="bg-gray-50 dark:bg-slate-700 text-black dark:text-gray-200 border-b border-gray-200 dark:border-slate-600">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">No</th>
                    <th className="px-4 py-3 whitespace-nowrap">Nama</th>
                    <th className="px-4 py-3 whitespace-nowrap">Email</th>
                    <th className="px-4 py-3 whitespace-nowrap">Kata Sandi</th>
                    <th className="px-4 py-3 whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {users && users.data.length > 0 ? (
                    users.data
                      .filter((u) => u.role === "admin")
                      .map((user, idx) => (
                        <tr
                          key={user.id}
                          className="text-center border-b border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                        >
                          <td className="px-4 py-3">
                            {(users.current_page - 1) * users.per_page +
                              idx +
                              1}
                          </td>
                          <td className="px-4 py-3">{user.name}</td>
                          <td className="px-4 py-3">{user.email}</td>
                          <td className="px-4 py-3">
                            <ShowHidePassword password={user.password_asli} />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => openEditModal(user)}
                                className="p-1 rounded-lg text-amber-500 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-slate-600"
                              >
                                <Edit className="w-5 h-5" />
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(user.id, user.name)
                                }
                                className="p-1 rounded-lg text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-slate-600"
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
                        className="text-center py-6 text-gray-600 dark:text-gray-300"
                      >
                        Belum ada data admin.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col md:flex-row justify-between items-center m-4 md:m-6 text-gray-600 dark:text-gray-300 gap-4">
              {users.current_page > 1 ? (
                <Link
                  href={users.links[0].url ?? "#"}
                  className="hover:underline"
                >
                  &lt;&lt; Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400">&lt;&lt; Sebelumnya</span>
              )}

              <div className="flex gap-2 overflow-x-auto max-w-full px-2">
                {users.links
                  .filter((l) => !isNaN(Number(l.label)))
                  .map((link, i) => (
                    <Link
                      key={i}
                      href={link.url ?? "#"}
                      className={`px-3 py-1 rounded ${
                        link.active
                          ? "text-red-600 dark:text-red-400 font-bold"
                          : "hover:bg-gray-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>

              {users.current_page < users.last_page ? (
                <Link
                  href={
                    users.links[users.links.length - 1].url ?? "#"
                  }
                  className="hover:underline"
                >
                  Selanjutnya &gt;&gt;
                </Link>
              ) : (
                <span className="text-gray-400">Selanjutnya &gt;&gt;</span>
              )}
            </div>
          </div>

          {/* MODAL EDIT */}
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent className="max-w-md bg-white dark:bg-slate-800 text-black dark:text-gray-200 border border-gray-300 dark:border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-black dark:text-white">
                  Edit Data Admin
                </DialogTitle>
                <DialogDescription className="text-gray-600 dark:text-gray-400">
                  Ubah informasi admin di bawah, lalu tekan "Simpan".
                </DialogDescription>
              </DialogHeader>

              {editData && (
                <div className="space-y-3 mt-3">
                  <div>
                    <label className="text-sm font-medium text-black dark:text-gray-200">
                      Nama
                    </label>
                    <Input
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          name: e.target.value,
                        })
                      }
                      className="mt-1 bg-white dark:bg-slate-700 text-black dark:text-gray-200 border-gray-300 dark:border-slate-600"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-black dark:text-gray-200">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          email: e.target.value,
                        })
                      }
                      className="mt-1 bg-white dark:bg-slate-700 text-black dark:text-gray-200 border-gray-300 dark:border-slate-600"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-black dark:text-gray-200">
                      Kata Sandi
                    </label>
                    <Input
                      type="text"
                      value={editData.password_asli || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          password_asli: e.target.value,
                        })
                      }
                      className="mt-1 bg-white dark:bg-slate-700 text-black dark:text-gray-200 border-gray-300 dark:border-slate-600"
                    />
                  </div>

                  <div className="mt-6 flex justify-end gap-2">
                    <button
                      onClick={() => setIsEditOpen(false)}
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
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </AppLayout>
  );
}