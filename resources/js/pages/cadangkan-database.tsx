import { Head } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { FileDown, Trash2, Database } from "lucide-react";
import Swal from "sweetalert2";
import { type BreadcrumbItem } from "@/types";

interface DatabaseBackup {
    id: number;
    path: string;
    created_at: string;
}

interface PageProps {
    auth: {
        user: any;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Cadangkan Database",
        href: "/cadangkan-database",
    },
];

export default function BackupDatabase({ auth }: PageProps) {
    const [backups, setBackups] = useState<DatabaseBackup[]>([]);
    const [isBackingUp, setIsBackingUp] = useState(false);

    useEffect(() => {
        loadBackups();
    }, []);

    const loadBackups = () => {
        axios.get("/get-backups").then((res) => {
            setBackups(res.data);
        });
    };

    const backup = () => {
        setIsBackingUp(true);

        axios.post("/backup")
            .then(() => {
                loadBackups();
            })
            .catch(() => {
                Swal.fire("Error", "Backup gagal, cek server!", "error");
            })
            .finally(() => {
                // Biar tombol tidak langsung balik
                setTimeout(() => {
                    setIsBackingUp(false);
                }, 800);
            });
    };

    const download = (path: string) => {
        window.location.href = `/download-backup/${path}`;
    };

    const deleteBackup = (path: string, id: number) => {
        Swal.fire({
            title: "Hapus Backup?",
            text: "Backup yang dihapus tidak bisa dikembalikan.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, hapus",
            cancelButtonText: "Batal",
            confirmButtonColor: "#dc2626",
        }).then((res) => {
            if (res.isConfirmed) {
                axios.post("/delete-backup", { id, backup_file: path }).then(() => {
                    loadBackups();
                    Swal.fire({
                    title: "Terhapus",
                    text: "Backup berhasil dihapus.",
                    icon: "success",
                    confirmButtonText: "OK",
                    confirmButtonColor: "#dd2d2d",
                    });
                });
            }
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cadangkan Database" />

            <div className="flex justify-center min-h-[80vh] p-4 sm:p-6 bg-[#fffaf3] dark:bg-slate-900 
                            text-black dark:text-gray-200 transition-colors">

                <div className="w-full max-w-7xl">
                    <h1 className="text-2xl font-bold text-center sm:text-left dark:text-white">
                        Cadangkan Database
                    </h1>
                    <p className="text-red-600 dark:text-red-400 text-center sm:text-left">
                        Kelola backup database aplikasi.
                    </p>

                    {/* Button Backup */}
                    <div className="mt-6 mb-4">
                        <Button
                            onClick={backup}
                            disabled={isBackingUp}
                            className="bg-red-600 text-white hover:bg-red-700 dark:bg-red-700
                                       dark:hover:bg-red-600 rounded-xl px-4 py-2"
                        >
                            <Database className="w-4 h-4 mr-2" />
                            {isBackingUp ? "Processing..." : "Backup Sekarang"}
                        </Button>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-2xl shadow-sm 
                                    border border-gray-200 dark:border-slate-700">

                        <table className="w-full text-sm text-black dark:text-gray-200">
                            <thead className="bg-gray-50 dark:bg-slate-700 text-black dark:text-gray-200 border-b 
                                              border-gray-200 dark:border-slate-700">
                                <tr>
                                    <th className="px-4 py-3 text-center">File</th>
                                    <th className="px-4 py-3 text-center">Tanggal</th>
                                    <th className="px-4 py-3 text-center">Waktu</th>
                                    <th className="px-4 py-3 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {backups.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="px-4 py-4 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            Tidak ada backup.
                                        </td>
                                    </tr>
                                ) : (
                                    backups.map((backup) => (
                                        <tr
                                            key={backup.id}
                                            className="border-b border-gray-200 dark:border-slate-700 
                                                        hover:bg-gray-50 dark:hover:bg-slate-700"
                                            >
                                            <td className="px-4 py-3 font-mono">{backup.path}</td>

                                            {/* Tanggal */}
                                            <td className="px-4 py-3 text-center">
                                                {new Date(backup.created_at).toLocaleDateString("id-ID")}
                                            </td>

                                            {/* Waktu */}
                                            <td className="px-4 py-3 text-center">
                                            {(() => {
                                                const d = new Date(backup.created_at);
                                                const hh = String(d.getHours()).padStart(2, "0");
                                                const mm = String(d.getMinutes()).padStart(2, "0");
                                                const ss = String(d.getSeconds()).padStart(2, "0");
                                                return `${hh}:${mm}:${ss}`;
                                            })()}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex justify-center gap-2">
                                                    {/* Download */}
                                                    <button
                                                        onClick={() => download(backup.path)}
                                                        className="p-1 rounded-lg text-green-600 dark:text-green-400 
                                                                   hover:bg-green-100 dark:hover:bg-slate-600"
                                                    >
                                                        <FileDown className="w-5 h-5" />
                                                    </button>

                                                    {/* Delete */}
                                                    <button
                                                        onClick={() =>
                                                            deleteBackup(backup.path, backup.id)
                                                        }
                                                        className="p-1 rounded-lg text-red-600 dark:text-red-400 
                                                                   hover:bg-red-100 dark:hover:bg-slate-600"
                                                    >
                                                        <Trash2 className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}