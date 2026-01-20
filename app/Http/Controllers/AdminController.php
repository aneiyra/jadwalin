<?php

namespace App\Http\Controllers;

use App\Exports\AdminExport;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class AdminController extends Controller
{
    public function index(Request $request)
    {

        $query = User::select('id', 'name', 'email', 'role', 'password_asli') ->where('role', 'admin');

        // Filter pencarian
        if ($search = $request->input('search')) {
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $perPage = $request->get('perPage', 10);
        $total = (clone $query)->count();
        $page = $query->paginate($perPage)->withQueryString();

        $users = $query->orderBy('name')->paginate($perPage)->withQueryString();

        return Inertia::render('admin', [
            'users'        => $users,
            'totalAdmin'   => $total,
            'filters'      => $request->only(['search','per_page']),
        ]);
        
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
        ]);

        User::create([
            'name'     => $validated['nama'],
            'email'    => $validated['email'],
            'password' => bcrypt($request->password),
            'password_asli' => $request->password,
            'role'          => 'admin',
        ]);

        return redirect()->route('admin')->with('success', 'Admin berhasil ditambahkan.');
    }

    public function update(Request $request, $id)
    {
        $admin = User::findOrFail($id);

        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'password_asli' => 'nullable|string|min:6',
        ]);

        $data = [
            'name'  => $validated['name'],
            'email' => $validated['email'],
        ];

        if (!empty($validated['password_asli'])) {
            $data['password'] = bcrypt($validated['password_asli']);
            $data['password_asli'] = $validated['password_asli'];
        }

        $admin->update($data);

        return back()->with('success', 'Data admin berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $admin = User::findOrFail($id);
        $admin->delete();

        return redirect()->route('admin')->with('success', 'Admin berhasil dihapus.');
    }

        public function exportExcel()
    {
        return Excel::download(new AdminExport, 'admin.xlsx');
    }

    public function exportPdf()
    {
        $data = User::select('name', 'email', )->get();

        $pdf = Pdf::loadView('pdf.admin', compact('data'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('admin.pdf');
    }
}
