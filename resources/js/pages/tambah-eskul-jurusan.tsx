import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm } from "@inertiajs/react";
import { type BreadcrumbItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import Swal from "sweetalert2";

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Tambah Eskul Jurusan",
    href: "/tambah-eskul-jurusan",
  },
];

export default function TambahEskulJurusan() {

type EskulJurusanForm = {
  nama: string;
  email: string;
  ketua: string;
  kontak_ketua: string;
  pembina: string;
  kontak_pembina: string;
  foto: File | null;
};

const { data, setData, post, processing, errors } = useForm<EskulJurusanForm>({
  nama: "",
  email: "",
  ketua: "",
  pembina: "",
  kontak_pembina: "",
  kontak_ketua: "",
  foto: null,
});

  const [showPassword, setShowPassword] = useState(false);
  const [previewFoto, setPreviewFoto] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    post("/eskul-jurusan", {
      forceFormData: true, // penting untuk upload file
      onSuccess: () => {
        Swal.fire({
          title: "Berhasil",
          text: "Data eskul/jurusan berhasil ditambahkan.",
          icon: "success",
          confirmButtonText: "OK",
          confirmButtonColor: "#2563eb",
        }).then(() => {
          window.location.href = "/eskul-jurusan";
        });
      },
      onError: () => {
        Swal.fire("Error", "Gagal menambahkan data.", "error");
      },
    });
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setData("foto", file);

    if (file) {
      setPreviewFoto(URL.createObjectURL(file));
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Tambah Eskul Jurusan" />
      <div className="p-6">
        <h1 className="text-2xl font-bold">Tambah Eskul Jurusan</h1>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-8 mt-10">
          <form onSubmit={submit} encType="multipart/form-data" className="space-y-6">
            {/* Nama */}
            <div className="space-y-2">
              <Label>Nama Ekstrakurikuler</Label>
              <Input
                type="text"
                value={data.nama}
                onChange={(e) => setData("nama", e.target.value)}
                placeholder="Masukkan Nama Ekstrakurikuler"
                className="h-11"
              />
              {errors.nama && <p className="text-red-500 text-sm">{errors.nama}</p>}
            </div>

            {/* Email Eskul */}
            <div className="space-y-2">
              <Label>Email Ekstrakurikuler</Label>
              <Input
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                placeholder="Masukkan email admin"
                className="h-11"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* ketua */}
            <div className="space-y-2">
              <Label>Nama Pembina</Label>
              <Input
                type="text"
                value={data.pembina}
                onChange={(e) => setData("pembina", e.target.value)}
                placeholder="Masukkan Nama Pembina"
                className="h-11"
              />
              {errors.pembina && <p className="text-red-500 text-sm">{errors.ketua}</p>}
            </div>

            {/* Kontak ketua */}
            <div className="space-y-2">
              <Label>Kontak Pembina</Label>
              <Input
                type="number"
                value={data.kontak_pembina}
                onChange={(e) => setData("kontak_pembina", e.target.value)}
                placeholder="Masukkan Nomor Kontak"
                className="h-11"
              />
              {errors.kontak_pembina && (
                <p className="text-red-500 text-sm">{errors.kontak_pembina}</p>
              )}
            </div>

            {/* ketua */}
            <div className="space-y-2">
              <Label>Nama Ketua</Label>
              <Input
                type="text"
                value={data.ketua}
                onChange={(e) => setData("ketua", e.target.value)}
                placeholder="Masukkan Nama Ketua"
                className="h-11"
              />
              {errors.ketua && <p className="text-red-500 text-sm">{errors.ketua}</p>}
            </div>

            {/* Kontak ketua */}
            <div className="space-y-2">
              <Label>Kontak Ketua</Label>
              <Input
                type="number"
                value={data.kontak_ketua}
                onChange={(e) => setData("kontak_ketua", e.target.value)}
                placeholder="Masukkan Nomor Kontak"
                className="h-11"
              />
              {errors.kontak_ketua && (
                <p className="text-red-500 text-sm">{errors.kontak_ketua}</p>
              )}
            </div>

            {/* Foto */}
            <div className="space-y-2">
              <Label>Foto Ekstrakurikuler (Opsional)</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleFotoChange}
                className="h-11"
              />
              {errors.foto && <p className="text-red-500 text-sm">{errors.foto}</p>}

              {previewFoto && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">Preview:</p>
                  <img
                    src={previewFoto}
                    alt="Preview"
                    className="h-32 w-32 object-cover rounded-lg border"
                  />
                </div>
              )}
            </div>

            {/* Password */}
            {/* <div className="space-y-2">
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
            </div> */}
            <p className="text-sm text-gray-600 mt-3 dark:text-white">
              Kata sandi default untuk akun baru adalah: <strong>smkn1juara</strong>
            </p>

            {/* Tombol */}
            <div className="flex justify-end gap-3 pt-6">
              <Link href="/eskul-jurusan">
                <Button type="button" variant="secondary" className="dark:bg-slate-500">
                  Kembali
                </Button>
              </Link>

              <Button
                type="submit"
                disabled={processing}
                className="bg-red-600 text-white"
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
