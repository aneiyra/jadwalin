<?php

namespace App\Http\Controllers;

use App\Models\AktivitasAdminModel;
use App\Models\TempatModel;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TempatController extends Controller
{
    public function index(Request $request)
    {
        $query = TempatModel::query();

        if ($request->has('search') && $request->search != '') {
            $query->where('nama', 'like', '%' . $request->search . '%');
        }

        $perPage = $request->get('perPage', 10);
        $total = (clone $query)->count();
        $page = $query->paginate($perPage)->withQueryString();

        return Inertia::render('tempat', [
            'tempat' => $page,
            'totalTempat' => $total,
            'filters' => $request->only('search', 'perPage')
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
        ]);

        // BUAT SEKALI SAJA
        $tempat = TempatModel::create([
            'nama' => $request->nama,
        ]);

        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'menambah',
            'target' => 'tempat',
            'target_nama' => $tempat->nama,
            'deskripsi' => Auth::user()->name . ' menambah tempat "' . $tempat->nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('tempat')
            ->with('success', 'Data berhasil ditambahkan');
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
        ]);

        $tempat = TempatModel::findOrFail($id);
        $tempat->update($request->only(['nama']));

        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'mengubah',
            'target' => 'tempat',
            'target_nama' => $tempat->nama,
            'deskripsi' => Auth::user()->name . ' mengubah tempat "' . $tempat->nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('tempat')
            ->with('success', 'Data berhasil diperbarui');
    }

    public function destroy($id)
    {
        $tempat = TempatModel::findOrFail($id);
        $tempat->delete();

        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'menghapus',
            'target' => 'tempat',
            'target_nama' => $tempat->nama,
            'deskripsi' => Auth::user()->name . ' menghapus tempat "' . $tempat->nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('tempat')
            ->with('success', 'Data berhasil dihapus');
    }
    
}
