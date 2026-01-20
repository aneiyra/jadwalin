<?php

namespace App\Http\Controllers;

use App\Models\DMKegiatan;
use App\Models\EskulJurusanModel;
use App\Models\TempatModel;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalEskul     = EskulJurusanModel::count();

        $now   = now();
        $year  = $now->year;
        $month = (int) request('month', $now->month);

        $totalKegiatan  = DMKegiatan::where('status', 'diajukan')
            ->whereYear('created_at', $year)
            ->whereMonth('created_at', $month)
            ->count();
            
        $totalTempat    = TempatModel::count();

        $now   = now();
        $year  = $now->year;
        $month = (int) request('month', $now->month);

        // === HARIAN ===
        $daysInMonth = now()->setMonth($month)->daysInMonth;

        $harianRaw = DMKegiatan::selectRaw('DAY(created_at) as tanggal, COUNT(*) as total')
            ->whereYear('created_at', $year)
            ->whereMonth('created_at', $month)
            ->groupBy('tanggal')
            ->pluck('total', 'tanggal');

        $harian = collect(range(1, $daysInMonth))->map(function ($day) use ($harianRaw) {
            return [
                'tanggal' => $day,
                'total'   => (int) ($harianRaw[$day] ?? 0),
            ];
        });

        // === BULANAN ===
        $bulananRaw = DMKegiatan::selectRaw('MONTH(created_at) as bulan, COUNT(*) as total')
            ->whereYear('created_at', $year)
            ->groupBy('bulan')
            ->pluck('total', 'bulan');

        $bulanan = collect(range(1, 12))->map(function ($bulan) use ($bulananRaw) {
            return [
                'bulan' => $bulan,
                'total' => (int) ($bulananRaw[$bulan] ?? 0),
            ];
        });

        // === MINGGUAN ===
        $mingguanRaw = DMKegiatan::selectRaw('MONTH(created_at) as bulan, WEEK(created_at, 1) - WEEK(DATE_SUB(created_at, INTERVAL DAYOFMONTH(created_at)-1 DAY), 1) + 1 as minggu, COUNT(*) as total')
            ->whereYear('created_at', $year)
            ->groupBy('bulan','minggu')
            ->get()
            ->groupBy('bulan');

        $mingguan = [];
        foreach (range(1, 12) as $bulan) {
            $lastWeek = now()->setMonth($bulan)->endOfMonth()->weekOfMonth;

            $dataBulan = $mingguanRaw[$bulan] ?? collect();
            $map = $dataBulan->mapWithKeys(fn($row) => [$row->minggu => (int)$row->total]);

            foreach (range(1, $lastWeek) as $minggu) {
                $mingguan[] = [
                    'bulan'  => $bulan,
                    'minggu' => $minggu,
                    'total'  => $map[$minggu] ?? 0,
                ];
            }
        }

        // === TAHUNAN ===
        $tahunStart = 2024;
        $tahunEnd   = $year;

        $tahunanRaw = DMKegiatan::selectRaw('YEAR(created_at) as tahun, COUNT(*) as total')
            ->whereYear('created_at', '>=', $tahunStart)
            ->groupBy('tahun')
            ->pluck('total', 'tahun');

        $tahunan = collect(range($tahunStart, $tahunEnd))->map(function ($tahun) use ($tahunanRaw) {
            return [
                'tahun' => $tahun,
                'total' => (int) ($tahunanRaw[$tahun] ?? 0),
            ];
        });

        return Inertia::render('dashboard', [
            'totalEskul'    => $totalEskul,
            'totalKegiatan' => $totalKegiatan,
            'totalTempat'   => $totalTempat,
            'statistik'     => [
                'bulanan'   => $bulanan,
                'mingguan'  => $mingguan,
                'hari'    => $harian,
                'tahunan'   => $tahunan,
            ],
            'selectedMonth' => (int) $month, // kirim ke FE biar tau bulan aktif
        ]);
    }

}
