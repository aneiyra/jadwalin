<?php

namespace App\Http\Controllers;

use App\Exports\EskulJurusanExport;
use App\Models\AktivitasAdminModel;
use App\Models\EskulJurusanModel;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class EskulJurusanController extends Controller
{
    public function index(Request $request)
    {
        $query = EskulJurusanModel::query();

        // Filter pencarian
        if ($request->has('search') && $request->search != '') {
            $query->where(function($q) use ($request) {
                $q->where('nama', 'like', '%' . $request->search . '%')
                ->orWhere('ketua', 'like', '%' . $request->search . '%')
                ->orWhere('kontak_ketua', 'like', '%' . $request->search . '%')
                ->orWhere('email', 'like', '%' . $request->search . '%')
                ->orWhere('pembina', 'like', '%' . $request->search . '%')
                ->orWhere('kontak_pembina', 'like', '%' . $request->search . '%');
            });
        }

        // Ambil per_page dari request (default 10)
        $perPage = $request->get('per_page', 10);

        $total = (clone $query)->count();
        $page  = $query->paginate($perPage)->withQueryString();

        return Inertia::render('eskul-jurusan', [
            'eskulJurusan' => $page,
            'totalEskul'   => $total,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'ketua' => 'required|string|max:255',
            'kontak_ketua' => 'required|string|max:20',
            'pembina' => 'nullable|string|max:255',
            'kontak_pembina' => 'nullable|string|max:20',
            'email' => 'required|email|unique:eskul_jurusan,email',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // simpan foto jika ada
        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('foto_eskul', 'public');
        }

        // set default password
        $defaultPassword = 'smkn1juara';
        $validated['password_asli'] = $defaultPassword;
        $validated['password'] = Hash::make($defaultPassword);

        $eskul = EskulJurusanModel::create($validated);

        // $eskul = EskulJurusanModel::create([
        //     'nama' => $request->nama,
        // ]);

        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'menambah',
            'target' => 'tempat',
            'target_nama' => $eskul->nama,
            'deskripsi' => Auth::user()->name . ' menambah ekstrakurikuler/jurusan "' . $eskul->nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('eskul-jurusan')
            ->with('success', 'Data berhasil ditambahkan. Password default: smkn1juara');
    }

    public function update(Request $request, $id)
    {
        $eskul = EskulJurusanModel::findOrFail($id);

        $request->validate([
            'nama' => 'required|string|max:255',
            'ketua' => 'required|string|max:255',
            'kontak_ketua' => 'required|string|max:255',
            'pembina' => 'nullable|string|max:255',
            'kontak_pembina' => 'nullable|string|max:255',
            'email' => 'required|email|unique:eskul_jurusan,email,' . $eskul->id_eksjur . ',id_eksjur',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $data = $request->only(['nama', 'ketua', 'kontak_ketua', 'pembina', 'kontak_pembina', 'email']);

        if (Auth::user()->role === 'super-admin' && $request->filled('password')) {
            $data['password'] = Hash::make($request->password);
            $data['password_asli'] = $request->password;
        }

        if ($request->hasFile('foto')) {
            if ($eskul->foto && Storage::disk('public')->exists($eskul->foto)) {
                Storage::disk('public')->delete($eskul->foto);
            }
            $data['foto'] = $request->file('foto')->store('foto_eskul', 'public');
        }

        $eskul->update($data);

        $eskul = EskulJurusanModel::findOrFail($id);


        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'mengubah',
            'target' => 'tempat',
            'target_nama' => $eskul->nama,
            'deskripsi' => Auth::user()->name . ' mengubah ekstrakurikuler/jurusan "' . $eskul->nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('eskul-jurusan')
            ->with('success', 'Data berhasil diperbarui');
    }

    public function destroy($id)
    { 
        $eskul = EskulJurusanModel::findOrFail($id);

        // Simpan nama sebelum dihapus
        $nama = $eskul->nama;

        // hapus file foto juga
        if ($eskul->foto && Storage::disk('public')->exists($eskul->foto)) {
            Storage::disk('public')->delete($eskul->foto);
        }

        // hapus data
        $eskul->delete();

        // catat aktivitas
        AktivitasAdminModel::create([
            'admin_id' => Auth::id(),
            'aksi' => 'menghapus',
            'target' => 'eskul/jurusan',
            'target_nama' => $nama,
            'deskripsi' => Auth::user()->name . ' menghapus ekstrakurikuler/jurusan "' . $nama . '" pada ' . now()->format('d M Y H:i'),
        ]);

        return redirect()->route('eskul-jurusan')
            ->with('success', 'Data berhasil dihapus.');
    }

    public function exportExcel()
    {
        return Excel::download(new EskulJurusanExport, 'eskul_jurusan.xlsx');
    }

    public function exportPdf()
    {
        $data = EskulJurusanModel::select(
            'nama',
            'email',
            'ketua',
            'kontak_ketua',
            'pembina',
            'kontak_pembina'
        )->get();

        $pdf = Pdf::loadView('pdf.eskul', compact('data'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('eskul-jurusan.pdf');
    }
}
