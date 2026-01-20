import { useEffect, useRef, useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { dashboard } from "@/routes";
import { type BreadcrumbItem } from "@/types";
import { Head, Link, router } from "@inertiajs/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Listbox } from "@headlessui/react";

interface Props {
  totalEskul: number;
  totalKegiatan: number;
  totalTempat: number;
  statistik: {
    hari: { tanggal: number; total: number }[];
    mingguan: { bulan: number; minggu: number; total: number }[];
    bulanan: { bulan: number; total: number }[];
    tahunan: { tahun: number; total: number }[];
  };
}

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Beranda",
    href: dashboard().url,
  },
];

function StatCard({ title, value, desc, href }: any) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6 relative flex flex-col gap-1 transition">
      <p className="text-xs font-semibold text-gray-500 dark:text-gray-300 uppercase">{title}</p>
      <h2 className="text-3xl font-bold text-red-600">{value}</h2>
      <p className="text-sm text-gray-500 dark:text-gray-300">{desc}</p>
      <div className="absolute top-4 right-4">
        {href && (
          <Link href={href}>
            <div className="bg-red-600 text-white p-2 rounded-full shadow">
              <ArrowUpRight size={18} />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

function StatistikChart({ statistik, filter, selectedMonth, setSelectedMonth }: any) {
  const chartRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    if ((chartRef.current as any)._chartInstance) {
      (chartRef.current as any)._chartInstance.destroy();
    }

    let labels: string[] = [];
    let dataValues: number[] = [];

    if (filter === "hari") {
      const now = new Date();
      const totalDays = new Date(now.getFullYear(), selectedMonth, 0).getDate();
      labels = Array.from({ length: totalDays }, (_, i) => `Hari ${i + 1}`);
      const dataMap = Object.fromEntries(statistik.hari.map((d: any) => [d.tanggal, d.total]));
      dataValues = labels.map((_, i) => dataMap[i + 1] ?? 0);
    } else if (filter === "minggu") {
      const mingguData = statistik.mingguan.filter((d: any) => d.bulan === selectedMonth);
      const maxMinggu = Math.max(...mingguData.map((d: any) => d.minggu), 4);
      labels = Array.from({ length: maxMinggu }, (_, i) => `Minggu ${i + 1}`);
      const dataMap = Object.fromEntries(mingguData.map((d: any) => [d.minggu, d.total]));
      dataValues = labels.map((_, i) => dataMap[i + 1] ?? 0);
    } else if (filter === "bulan") {
      const bulanMap = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
      labels = statistik.bulanan.map((d: any) => bulanMap[d.bulan - 1]);
      dataValues = statistik.bulanan.map((d: any) => d.total);
    } else if (filter === "tahun") {
      const thisYear = new Date().getFullYear();
      labels = Array.from({ length: thisYear - 2024 + 1 }, (_, i) => (2024 + i).toString());
      const dataMap = Object.fromEntries(statistik.tahunan.map((d: any) => [d.tahun, d.total]));
      dataValues = labels.map((t) => dataMap[parseInt(t)] ?? 0);
    }

  const isDark = document.documentElement.classList.contains("dark");

  const axisColor = isDark ? "#E2E8F0" : "#0F172A";
  const gridColor = isDark ? "#334155" : "#e5e7eb";

    const chart = new (window as any).Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Kegiatan Masuk",
            data: dataValues,
            borderColor: "#dd2d2d",
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.4,
            fill: true,
            backgroundColor: (context: any) => {
              const { chart } = context;
              const { ctx, chartArea } = chart;
              if (!chartArea) return null;
              const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
              gradient.addColorStop(0, "rgba(221, 45, 45, 1)");
              gradient.addColorStop(1, "rgba(255, 250, 243, 1)");
              return gradient;
            },
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 20, bottom: 10 }
        },
        plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0,
            stepSize: 1,
            color: axisColor,
          },
          grid: { color: gridColor },
        },
        x: {
          ticks: {
            color: axisColor,
            maxRotation: 45,
            minRotation: 45,
          },
          grid: { display: false },
        },
      },
      },
    });

    (chartRef.current as any)._chartInstance = chart;
  }, [filter, selectedMonth, statistik]);

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        {(filter === "hari" || filter === "minggu") && (
          <select
            value={selectedMonth}
            onChange={(e) => {
              const m = Number(e.target.value);
              setSelectedMonth(m);
              router.get(`/beranda?month=${m}`, {}, { preserveState: true });
            }}
            className="bg-red-50 dark:bg-red-700 dark:text-white text-sm px-3 py-1 rounded-md"
          >
            {["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"].map((b, i) => (
              <option key={i} value={i + 1}>{b}</option>
            ))}
          </select>
        )}
      </div>

      <div className="relative w-full h-80">
        <p className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-semibold text-red-500">
          Kegiatan
        </p>

        <div className="w-full h-full px-6 pb-6">
          <canvas ref={chartRef} className="w-full h-full" />
        </div>

        <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs font-semibold text-red-500 m-3">
          {filter === "hari"
            ? "Tanggal"
            : filter === "minggu"
            ? "Minggu"
            : filter === "bulan"
            ? "Bulan"
            : "Tahun"}
        </p>
      </div>
    </div>
  );
}

export default function Dashboard({ totalEskul, totalKegiatan, totalTempat, statistik }: Props) {
  const [filter, setFilter] = useState("bulan");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />

      <div className="flex flex-col gap-6 p-6 bg-[#fffaf3] dark:bg-slate-900 min-h-screen transition">

        <div className="grid gap-6 md:grid-cols-3">
          <StatCard title="Total Kegiatan Masuk" value={totalKegiatan} desc="Kegiatan bulan ini" href="/data-masuk-kegiatan" />
          <StatCard title="Total Ekstrakurikuler" value={totalEskul} desc="Ekstrakurikuler aktif" href="/eskul-jurusan" />
          <StatCard title="Total Tempat Kegiatan" value={totalTempat} desc="Tempat kegiatan" href="/tempat" />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              Aktivitas {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </h3>

            <Listbox value={filter} onChange={setFilter}>
              {({ open }) => (
                <div className="relative">
                  <Listbox.Button className="flex items-center justify-between gap-1 bg-red-600 text-white text-sm px-3 py-1 rounded-md hover:bg-red-500 w-28 transition">
                    <span>{filter.charAt(0).toUpperCase() + filter.slice(1)}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
                  </Listbox.Button>

                  <Listbox.Options className="absolute mt-1 bg-white dark:bg-slate-700 rounded-md shadow-md z-10 w-28">
                    {["hari","minggu","bulan","tahun"].map((opt) => (
                      <Listbox.Option
                        key={opt}
                        value={opt}
                        className={({ active }) =>
                          `cursor-pointer px-3 py-1 text-sm ${
                            active
                              ? "bg-red-100 dark:bg-slate-600 text-red-600 dark:text-white"
                              : "text-gray-700 dark:text-gray-200"
                          }`
                        }
                      >
                        {opt.charAt(0).toUpperCase() + opt.slice(1)}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              )}
            </Listbox>
          </div>

          <StatistikChart
            statistik={statistik}
            filter={filter}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
        </div>
      </div>
    </AppLayout>
  );
}