import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "@inertiajs/react";
import { Eye, EyeOff } from "lucide-react";
import Swal from "sweetalert2";
import { title } from "process";
import { text } from "stream/consumers";
import { Icon } from "@/components/icon";

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Tambah Admin",
    href: "/tambah-admin",
  },
];

export default function TambahAdmin() {
  const { data, setData, post, processing, errors } = useForm({
    nama: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post("/admin", {
      onSuccess: () => {
        Swal.fire({
          title: "Berhasil",
          text: "Data admin berhasil ditambahkan.",
          icon: "success",
          confirmButtonText: "OK",
          confirmButtonColor: "#2563eb",
        }).then(() => {
          // redirect ke index setelah klik OK
          window.location.href = "/admin";
        });
      },
      onError: () => {
        Swal.fire({
          title: "Error", 
          text: "Gagal menambahkan data.", 
          icon: "error",
          confirmButtonText: "OK",
          confirmButtonColor: "#2563eb",});
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Tambah Data Admin" />
      <div className="p-6">
        <h1 className="text-2xl font-bold">Tambah Data Admin</h1>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-8 mt-10">
          <form onSubmit={submit} className="space-y-6">
            {/* Nama */}
            <div className="space-y-2">
              <Label>Nama</Label>
              <Input
                type="text"
                value={data.nama}
                onChange={(e) => setData("nama", e.target.value)}
                placeholder="Masukkan nama admin"
                className="h-11"
              />
              {errors.nama && <p className="text-red-500 text-sm">{errors.nama}</p>}
            </div>

            {/* Email Admin */}
            <div className="space-y-2">
              <Label>Email Admin</Label>
              <Input
                type="text"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                placeholder="Masukkan email admin"
                className="h-11"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
                  placeholder="Masukkan Password"
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

              {/* Tombol */}
              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6">
                <Link href="/admin" className="w-full sm:w-auto">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full sm:w-auto dark:bg-slate-500"
                  >
                    Kembali
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={processing}
                  className="bg-red-600 text-white w-full sm:w-auto"
                >
                  Tambah
                </Button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
