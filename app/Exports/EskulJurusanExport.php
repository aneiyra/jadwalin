<?php

namespace App\Exports;

use App\Models\EskulJurusanModel;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class EskulJurusanExport implements FromCollection, WithHeadings, WithStyles, WithColumnWidths
{
    public function collection()
    {
        return EskulJurusanModel::select('nama', 'email', 'PJ', 'kontak_PJ', 'password_asli')
            ->get()
            ->map(function ($item) {
                return [
                    'Username'   => $item->nama,
                    'Email'      => $item->email,
                    'Nama PJ'    => $item->PJ,
                    'Kontak PJ'  => $item->kontak_PJ,
                    'Password'   => $item->password_asli ?? '-',
                ];
            });
    }

    public function headings(): array
    {
        return ['Username', 'Email', 'Nama PJ', 'Kontak PJ', 'Password'];
    }

    public function styles(Worksheet $sheet)
    {
        // Styling header (baris pertama)
        $sheet->getStyle('A1:E1')->applyFromArray([
            'font' => [
                'bold' => true,
                'color' => ['rgb' => 'FFFFFF'],
            ],
            'fill' => [
                'fillType' => 'solid',
                'startColor' => ['rgb' => '007BFF'],
            ],
            'alignment' => [
                'horizontal' => 'center',
                'vertical' => 'center',
            ],
        ]);

        // Ambil baris terakhir data
        $lastRow = $sheet->getHighestRow();

        // Kolom A dan B (Username & Email) → rata kiri
        $sheet->getStyle("A2:A{$lastRow}")
            ->getAlignment()
            ->setHorizontal('left');
        $sheet->getStyle("B2:B{$lastRow}")
            ->getAlignment()
            ->setHorizontal('left');

        // Kolom C, D, E (Nama PJ, Kontak PJ, Password)
        $sheet->getStyle("C2:E{$lastRow}")
            ->getAlignment()
            ->setHorizontal('center');

        // Semua kolom → vertikal tengah
        $sheet->getStyle("A2:E{$lastRow}")
            ->getAlignment()
            ->setVertical('center');

        return [];
    }

    public function columnWidths(): array
    {
        return [
            'A' => 25, // Username
            'B' => 30, // Email
            'C' => 20, // Nama PJ
            'D' => 20, // Kontak PJ
            'E' => 20, // Password
        ];
    }
}
