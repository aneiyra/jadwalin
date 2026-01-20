import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, usePage, router } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Aktivitas Admin",
    href: "/aktivitas-admin",
  },
];

type PaginationLink = {
  url: string | null;
  label: string;
  active: boolean;
};

export default function AktivitasAdmin() {
  const { props }: any = usePage();
  const aktivitas = props.aktivitasAdmin?.data || [];
  const totalAktivitas = props.totalAktivitas || 0;
  const paginate = props.paginate;

  const [search, setSearch] = useState(
    new URLSearchParams(window.location.search).get("search") || ""
  );
  const [perPage, setPerPage] = useState(
    new URLSearchParams(window.location.search).get("per_page") || "10"
  );
  
  // filter
  const [filter, setFilter] = useState(
    new URLSearchParams(window.location.search).get("filter") || ""
  );
  const [month, setMonth] = useState(
    new URLSearchParams(window.location.search).get("month") || ""
  );
  const [year, setYear] = useState(
    new URLSearchParams(window.location.search).get("year") || ""
  );

  const handleFilterChange = (value: string) => {
    setFilter(value);
    router.get(
      "/aktivitas-admin",
      { search, per_page: perPage, filter: value, month, year },
      { preserveState: true, replace: true }
    );
  };

  const handleMonthYearChange = (m: string, y: string) => {
    setMonth(m);
    setYear(y);
    router.get(
      "/aktivitas-admin",
      { search, per_page: perPage, month: m, year: y },
      { preserveState: true, replace: true }
    );
  };

  // search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    router.get(
      "/aktivitas-admin",
      { search: e.target.value, per_page: perPage },
      { preserveState: true, replace: true }
    );
  };

  const handlePerPageChange = (value: string) => {
    setPerPage(value);
    router.get(
      "/aktivitas-admin",
      { search, per_page: value },
      { preserveState: true, replace: true }
    );
  };

  // menentukan warna berdasarkan aksi
  const getActionColor = (aksi: string) => {
    const lower = aksi.toLowerCase();

    if (lower.includes("hapus") || lower.includes("delete"))
      return "border-red-500 bg-red-50 dark:bg-red-900/20 dark:border-red-400";

    if (lower.includes("ubah") || lower.includes("edit"))
      return "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-400";

    if (
      lower.includes("tambah") ||
      lower.includes("menambah") ||
      lower.includes("add")
    )
      return "border-green-500 bg-green-50 dark:bg-green-900/20 dark:border-green-400";

    return "border-gray-300 bg-gray-50 dark:bg-slate-800 dark:border-slate-600";
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Aktivitas Admin" />

      <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 text-black dark:text-gray-200 transition-colors">
        <div className="w-full max-w-5xl">
          {/* Header */}
          <h1 className="text-2xl font-bold text-center sm:text-left text-gray-900 dark:text-white">
            Aktivitas Admin
          </h1>

          <p className="text-red-600 dark:text-red-400 text-center sm:text-left">
            Lihat semua{" "}
            <Link
              href="/aktivitas-admin"
              className="font-bold hover:text-red-700 dark:hover:text-red-300"
            >
              aktivitas admin
            </Link>
            .
          </p>

          {/* Search & Filter */}
          <div className="flex flex-wrap justify-end items-center gap-3">
            {/* Filter waktu */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                Filter:
              </span>

              <Select value={filter || undefined} onValueChange={handleFilterChange}>
                <SelectTrigger className="w-[140px] h-8 text-sm bg-white dark:bg-slate-800 dark:text-gray-200 dark:border-slate-600">
                  <SelectValue placeholder="Pilih filter" />
                </SelectTrigger>
                <SelectContent className="dark:bg-slate-800 dark:text-gray-200">
                  <SelectItem value="today">Hari Ini</SelectItem>
                  <SelectItem value="week">Minggu Ini</SelectItem>
                  <SelectItem value="month">Bulan Ini</SelectItem>
                  <SelectItem value="all">Semua</SelectItem>
                </SelectContent>
              </Select>

              {/* Bulan */}
              <Select value={month} onValueChange={(v) => handleMonthYearChange(v, year)}>
                <SelectTrigger className="w-[110px] h-8 text-sm bg-white dark:bg-slate-800 dark:text-gray-200 dark:border-slate-600">
                  <SelectValue placeholder="Bulan" />
                </SelectTrigger>
                <SelectContent className="dark:bg-slate-800 dark:text-gray-200">
                  {[
                    "Januari",
                    "Februari",
                    "Maret",
                    "April",
                    "Mei",
                    "Juni",
                    "Juli",
                    "Agustus",
                    "September",
                    "Oktober",
                    "November",
                    "Desember",
                  ].map((bulan, i) => (
                    <SelectItem key={i + 1} value={String(i + 1)}>
                      {bulan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Tahun */}
              <Select value={year} onValueChange={(v) => handleMonthYearChange(month, v)}>
                <SelectTrigger className="w-[90px] h-8 text-sm bg-white dark:bg-slate-800 dark:text-gray-200 dark:border-slate-600">
                  <SelectValue placeholder="Tahun" />
                </SelectTrigger>
                <SelectContent className="dark:bg-slate-800 dark:text-gray-200">
                  {[2023, 2024, 2025, 2026].map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Card List */}
          <div className="space-y-4 mt-4">
            {aktivitas.length > 0 ? (
              aktivitas.map((item: any, index: number) => (
                <div
                  key={item.id}
                  className={`flex flex-col sm:flex-row justify-between items-start sm:items-center border-l-4 p-4 rounded-xl shadow-sm transition hover:shadow-md ${getActionColor(item.action)} dark:text-gray-200`}
                >
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      {item.admin_name}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>

                    <p className="text-xs text-gray-400 dark:text-gray-400 mt-1">
                      {item.created_at}
                    </p>
                  </div>

                  <div className="mt-2 sm:mt-0">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        item.action.toLowerCase().includes("hapus") ||
                        item.action.toLowerCase().includes("delete")
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          : item.action.toLowerCase().includes("ubah") ||
                            item.action.toLowerCase().includes("edit")
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
                          : item.action.toLowerCase().includes("tambah") ||
                            item.action.toLowerCase().includes("menambah") ||
                            item.action.toLowerCase().includes("add")
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                          : "bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300"
                      }`}
                    >
                      {item.action}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-gray-500 dark:text-gray-300 italic bg-gray-50 dark:bg-slate-800 rounded-xl">
                Tidak ada aktivitas admin ditemukan
              </div>
            )}
          </div>

          {/* Pagination */}
          {props.paginate && (
            <div className="flex flex-col md:flex-row justify-between items-center m-4 md:m-6 text-gray-600 dark:text-gray-300 gap-4">

              {/* Sebelum */}
              {props.paginate.current_page > 1 ? (
                <Link
                  href={props.paginate.links[0].url ?? "#"}
                  className="hover:underline hover:text-red-600 dark:hover:text-red-400"
                >
                  &lt;&lt; Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600">&lt;&lt; Sebelumnya</span>
              )}

              {/* Nomor Halaman */}
              <div className="flex gap-2 overflow-x-auto max-w-full px-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {props.paginate.links
                  .filter((link: PaginationLink) => !isNaN(Number(link.label)))
                  .map((link: PaginationLink, i: number) => (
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
              {props.paginate.current_page < props.paginate.last_page ? (
                <Link
                  href={props.paginate.links[props.paginate.links.length - 1].url ?? "#"}
                  className="hover:underline hover:text-red-600 dark:hover:text-red-400"
                >
                  Selanjutnya &gt;&gt;
                </Link>
              ) : (
                <span className="text-gray-400 dark:text-gray-600">Selanjutnya &gt;&gt;</span>
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}