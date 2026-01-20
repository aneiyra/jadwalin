<?php

namespace App\Http\Controllers;

use App\Models\AktivitasAdminModel;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AktivitasAdminController extends Controller
{
    public function index(Request $request)
    {
        $query = AktivitasAdminModel::with('admin');

        // Filter pencarian
        if ($request->has('search') && $request->search != '') {
            $query->where('target_nama', 'like', '%' . $request->search . '%')
                  ->orWhere('aksi', 'like', '%' . $request->search . '%')
                  ->orWhere('deskripsi', 'like', '%' . $request->search . '%');
        }

        // Filter waktu
        if ($request->filter === 'today') {
            $query->whereDate('created_at', Carbon::today());
        } elseif ($request->filter === 'week') {
            $query->whereBetween('created_at', [Carbon::now()->startOfWeek(), Carbon::now()->endOfWeek()]);
        } elseif ($request->filter === 'month') {
            $query->whereMonth('created_at', Carbon::now()->month)
                  ->whereYear('created_at', Carbon::now()->year);
        } elseif ($request->filled('month') && $request->filled('year')) {
            $query->whereMonth('created_at', $request->month)
                  ->whereYear('created_at', $request->year);
        }

        //  Pagination
        $perPage = $request->get('per_page', 10);
        $total = (clone $query)->count();
        $page = $query->orderBy('created_at', 'desc')->paginate($perPage)->withQueryString();

        // Kirim ke Inertia
        return Inertia::render('aktivitas-admin', [
            'aktivitasAdmin' => $page->through(function ($item) {
                return [
                    'id' => $item->id,
                    'admin_name' => $item->admin?->name ?? '-',
                    'action' => $item->aksi,
                    'target' => $item->target,
                    'target_name' => $item->target_nama,
                    'description' => $item->deskripsi,
                    'created_at' => $item->created_at->format('d M Y H:i'),
                ];
            }),
            'paginate' => [
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'links' => $page->linkCollection(),
            ],
            'totalAktivitas' => $total,
            'filters' => $request->only('search', 'per_page'),
        ]);
    }
}
