<?php

namespace App\Http\Controllers;

use App\Exports\KegiatanExport;
use App\Models\AktivitasAdminModel;
use Illuminate\Support\Facades\Auth;
use App\Models\DMKegiatan;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class DMKegiatanController extends Controller
{
    public function index(Request $request)
    {
        $query = DMKegiatan::with([
            'eskulJurusan:id_eksjur,nama',
            'tempat:id_tempat,nama'
        ]);

        // Filter pencarian
        if ($request->has('search') && $request->search != '') {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nama_kegiatan', 'like', '%' . $search . '%')
                ->orWhere('hari_pelaksanaan', 'like', '%' . $search . '%')
                ->orWhereHas('eskulJurusan', function ($q2) use ($search) {
                    $q2->where('nama', 'like', '%' . $search . '%');
                })
                ->orWhereHas('tempat', function ($q3) use ($search) {
                    $q3->where('nama', 'like', '%' . $search . '%');
                });
            });
        }

        // Filter Bulan / Tahun
        if ($request->filled('month')) {
            $query->whereMonth('tanggal_mulai', $request->month);
        }
        if ($request->filled('year')) {
            $query->whereYear('tanggal_mulai', $request->year);
        }

        $total = (clone $query)->count();
        $data  = $query->paginate(10)->withQueryString();

        return Inertia::render('data-masuk-kegiatan', [
            'dataMasukKegiatan' => $data,
            'totalKegiatan'     => $total,
        ]);
    }

    public function show($id)
    {
        $kegiatan = DMKegiatan::with('tempat', 'eskul_jurusan')->findOrFail($id);

        return Inertia::render('Kegiatan/Detail', [
            'kegiatan' => [
                'nama_kegiatan'        => $kegiatan->nama_kegiatan,
                'id_tempat'            => $kegiatan->id_tempat,
                'nama_tempat'          => $kegiatan->tempat->nama_tempat,
                'peserta_kegiatan'     => $kegiatan->peserta_kegiatan,
                'hari_pelaksanaan'     => $kegiatan->hari_pelaksanaan,
                'tanggal_mulai'        => $kegiatan->tanggal_mulai,
                'waktu_mulai'          => $kegiatan->waktu_mulai,
                'tanggal_selesai'      => $kegiatan->tanggal_selesai,
                'waktu_selesai'        => $kegiatan->waktu_selesai,
                'PJ_kegiatan'          => $kegiatan->PJ_kegiatan,
                'kontak_PJ_kegiatan'   => $kegiatan->kontak_PJ_kegiatan,
                'id_eksjur'            => $kegiatan->id_eksjur,
                'laporan_akhir'        => $kegiatan->laporan_akhir,
                'status'               => $kegiatan->status,
            ]
        ]);
    }

    public function exportExcel(Request $request)
    {
        $month = $request->month ?: null;
        $year  = $request->year ?: null;

        $query = DMKegiatan::query();

        if ($month) {
            $query->whereMonth('tanggal_mulai', $month);
        }
        if ($year) {
            $query->whereYear('tanggal_mulai', $year);
        }

        $count = $query->count();
        if ($count === 0) {
            return response()->json([
                'success' => false,
                'message' => 'Tidak ada data kegiatan pada periode yang dipilih.'
            ], 404);
        }

        if ($year && !$month) {
            $namaFile = "Data Kegiatan Januari - Desember {$year}.xlsx";
        } elseif ($month && $year) {
            $namaBulan = Carbon::createFromDate((int)$year, (int)$month, 1)->translatedFormat('F Y');
            $namaFile = "Data Kegiatan Bulan {$namaBulan}.xlsx";
        } else {
            $namaFile = "Data Kegiatan Bulan " . Carbon::now()->translatedFormat('F Y') . ".xlsx";
        }

        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'export excel',
            'target' => 'data kegiatan',
            'target_nama' => '-',
            'deskripsi' => Auth::user()->name . ' mengekspor data kegiatan ke Excel pada ' . now()->format('d M Y H:i'),
        ]);

        return Excel::download(new KegiatanExport($month, $year), $namaFile);
    }

    public function exportPdf(Request $request)
    {
        $query = DMKegiatan::with(['eskulJurusan', 'tempat']);

        if ($request->filled('month')) {
            $query->whereMonth('tanggal_mulai', $request->month);
        }
        if ($request->filled('year')) {
            $query->whereYear('tanggal_mulai', $request->year);
        }

        $data = $query->get();

        if ($data->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'Tidak ada data kegiatan pada periode yang dipilih.'
            ], 404);
        }

        // Tentukan label bulan/tahun untuk judul PDF
        if ($request->filled('year') && !$request->filled('month')) {
            $bulanLabel = "Januari - Desember " . $request->year;
            $namaFile = "Data Kegiatan Januari - Desember {$request->year}.pdf";
        } elseif ($request->filled('month') && $request->filled('year')) {
            $bulanLabel = Carbon::createFromDate($request->year, $request->month, 1)->translatedFormat('F Y');
            $namaFile = "Data Kegiatan Bulan {$bulanLabel}.pdf";
        } else {
            $bulanLabel = Carbon::now()->translatedFormat('F Y');
            $namaFile = "Data Kegiatan Bulan {$bulanLabel}.pdf";
        }

        // Catat aktivitas admin
        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'export pdf',
            'target' => 'data kegiatan',
            'target_nama' => '-',
            'deskripsi' => Auth::user()->name . ' mengekspor data kegiatan ke PDF pada ' . now()->format('d M Y H:i'),
        ]);

        $pdf = Pdf::loadView('pdf.kegiatan', compact('data', 'bulanLabel'))
            ->setPaper('A4', 'landscape');

        return $pdf->download($namaFile);
    }

}
