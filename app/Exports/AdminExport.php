<?php

namespace App\Exports;

use App\Models\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class AdminExport implements FromCollection, WithHeadings, WithStyles, WithColumnWidths
{
    /**
     * Ambil data untuk diekspor
     */
    public function collection()
    {
        return User::select('name', 'email', 'password')
            ->get()
            ->map(function ($item) {
                return [
                    'Username' => $item->name,
                    'Email'    => $item->email,
                    'Password' => $item->password ?? '-',
                ];
            });
    }

    /**
     * Header kolom Excel
     */
    public function headings(): array
    {
        return ['Username', 'Email', 'Password'];
    }

    /**
     * Styling sheet Excel
     */
    public function styles(Worksheet $sheet)
    {
        // Header (baris 1)
        $sheet->getStyle('A1:C1')->applyFromArray([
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

        // Username & Email rata kiri
        $sheet->getStyle("A2:A{$lastRow}")
            ->getAlignment()
            ->setHorizontal('left');

        $sheet->getStyle("B2:B{$lastRow}")
            ->getAlignment()
            ->setHorizontal('left');

        // Password rata tengah
        $sheet->getStyle("C2:C{$lastRow}")
            ->getAlignment()
            ->setHorizontal('center');

        return [];
    }

    /**
     * Atur lebar kolom
     */
    public function columnWidths(): array
    {
        return [
            'A' => 25, // Username
            'B' => 35, // Email
            'C' => 20, // Password
        ];
    }
}
