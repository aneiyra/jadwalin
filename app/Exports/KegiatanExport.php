<?php

namespace App\Exports;

use App\Models\DMKegiatan;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use Carbon\Carbon;
use Illuminate\Support\Facades\App;

class KegiatanExport implements FromCollection, WithHeadings, WithStyles, WithColumnWidths, WithTitle
{
    protected $month;
    protected $year;

    public function __construct($month = null, $year = null)
    {
        $this->month = $month;
        $this->year  = $year;
    }

    public function collection()
    {
        $query = DMKegiatan::with(['eskulJurusan', 'tempat']);

        if ($this->month) {
            $query->whereMonth('tanggal_mulai', $this->month);
        }
        if ($this->year) {
            $query->whereYear('tanggal_mulai', $this->year);
        }

        return $query->get()->map(function ($item, $index) {
            return [
                'No'                => $index + 1,
                'Nama Kegiatan'     => $item->nama_kegiatan,
                'Eskul/Jurusan'     => $item->eskulJurusan->nama ?? '-',
                'Tempat'            => $item->tempat->nama ?? '-',
                'Hari'              => $item->hari_pelaksanaan,
                'Tanggal Mulai'     => $item->tanggal_mulai ? Carbon::parse($item->tanggal_mulai)->translatedFormat('l, d F Y') : '-',
                'Waktu Mulai'       => $item->waktu_mulai,
                'Tanggal Selesai'   => $item->tanggal_selesai ? Carbon::parse($item->tanggal_selesai)->translatedFormat('l, d F Y') : '-',
                'Waktu Selesai'     => $item->waktu_selesai,
                'PJ Kegiatan'       => $item->PJ_kegiatan,
                'Kontak PJ'         => $item->kontak_PJ_kegiatan,
                'Status'            => $item->status,
            ];
        });
    }

    public function headings(): array
    {
        return [
            'No',
            'Nama Kegiatan',
            'Eskul/Jurusan',
            'Tempat',
            'Hari',
            'Tanggal Mulai',
            'Waktu Mulai',
            'Tanggal Selesai',
            'Waktu Selesai',
            'PJ Kegiatan',
            'Kontak PJ',
            'Status',
        ];
    }

    public function styles(Worksheet $sheet)
    {
        Carbon::setLocale('id');
        App::setLocale('id');

        // Geser baris header ke bawah satu
        $sheet->insertNewRowBefore(1, 1);

        // Tentukan teks judul
        if ($this->year && !$this->month) {
            // Kalau hanya tahun, berarti semua bulan dalam tahun tersebut
            $judul = "Data Kegiatan Bulan Januari - Desember {$this->year}";
        } elseif ($this->month && $this->year) {
            $bulan = Carbon::createFromDate((int)$this->year, (int)$this->month, 1)->translatedFormat('F Y');
            $judul = "Data Kegiatan Bulan {$bulan}";
        } else {
            // Default: bulan & tahun saat ini
            $judul = "Data Kegiatan Bulan " . Carbon::now()->translatedFormat('F Y');
        }

        // Set judul di baris pertama
        $sheet->setCellValue('A1', $judul);
        $sheet->mergeCells('A1:L1');
        $sheet->getStyle('A1')->applyFromArray([
            'font' => ['bold' => true, 'size' => 14, 'color' => ['rgb' => '000000']],
            'alignment' => ['horizontal' => 'center', 'vertical' => 'center'],
        ]);

        // Header tabel (baris ke-2) biru
        $sheet->getStyle('A2:L2')->applyFromArray([
            'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF']],
            'fill' => ['fillType' => 'solid', 'color' => ['rgb' => 'dd2d2d']],
            'alignment' => ['horizontal' => 'center', 'vertical' => 'center'],
            'borders' => ['allBorders' => ['borderStyle' => 'thin']],
        ]);

        // Data
        $lastRow = $sheet->getHighestRow();
        $sheet->getStyle("A3:L{$lastRow}")->applyFromArray([
            'fill' => ['fillType' => 'none'],
        ]);

        // Border seluruh tabel
        $sheet->getStyle("A1:L{$lastRow}")
            ->getBorders()
            ->getAllBorders()
            ->setBorderStyle('thin');

        // Kolom yang diratakan tengah
        $centerColumns = ['A', 'E', 'G', 'I', 'J', 'K', 'L'];
        foreach ($centerColumns as $col) {
            $sheet->getStyle("{$col}3:{$col}{$lastRow}")
                ->getAlignment()
                ->setHorizontal('center')
                ->setVertical('center');
        }

        return [];
    }

    public function columnWidths(): array
    {
        return [
            'A' => 5,
            'B' => 25,
            'C' => 20,
            'D' => 20,
            'E' => 12,
            'F' => 20,
            'G' => 15,
            'H' => 20,
            'I' => 15,
            'J' => 20,
            'K' => 20,
            'L' => 15,
        ];
    }

    public function title(): string
    {
        return 'Data Kegiatan';
    }
}