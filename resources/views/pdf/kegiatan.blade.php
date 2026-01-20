<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Data Kegiatan</title>
    <style>
        @page {
            margin: 20px;
        }
        body {
            font-family: sans-serif;
            font-size: 12px;
            margin: 0;
            padding: 0;
        }
        .header {
            text-align: center;
            margin-bottom: 15px;
        }
        .header img {
            width: 80px;
        }
        .header h2 {
            margin: 5px 0 0;
        }
        .header p {
            margin: 0;
            color: #555;
            font-size: 13px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }
        th, td {
            border: 1px solid #000;
            padding: 6px 4px;
        }
        th {
            background-color: #dd2d2d;
            color: white;
            text-align: center;
            font-size: 11px;
        }
        td {
            vertical-align: top;
            font-size: 11px;
        }
        tr:nth-child(even) {
            background-color: #f8f8f8;
        }
    </style>
</head>
<body>
    @php
        use Carbon\Carbon;
        use Illuminate\Support\Facades\App;

        Carbon::setLocale('id');
        App::setLocale('id');
        $periodeLabel = $bulanLabel ?? Carbon::now()->translatedFormat('F Y');
    @endphp

    <div class="header">
        <img src="{{ public_path('gambar/smkn-logo.png') }}" alt="Logo SMK">
        <h2>SMK Negeri 1 Cimahi</h2>
        <p>Laporan Data Kegiatan Ekstrakurikuler & Jurusan</p>
        <h4>Bulan {{ $periodeLabel }}</h4>
    </div>

    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>Nama Kegiatan</th>
                <th>Eskul/Jurusan</th>
                <th>Tempat</th>
                <th>Hari</th>
                <th>Tanggal Mulai</th>
                <th>Waktu Mulai</th>
                <th>Tanggal Selesai</th>
                <th>Waktu Selesai</th>
                <th>PJ</th>
                <th>Kontak PJ</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach($data as $index => $item)
                <tr>
                    <td style="text-align: center; width: 30px;">{{ $index + 1 }}</td>
                    <td>{{ $item->nama_kegiatan }}</td>
                    <td>{{ $item->eskulJurusan->nama ?? '-' }}</td>
                    <td>{{ $item->tempat->nama ?? '-' }}</td>
                    <td style="text-align: center;">{{ $item->hari_pelaksanaan }}</td>

                    <td style="text-align: center;">
                        {{ Carbon::parse($item->tanggal_mulai)->translatedFormat('l, d F Y') }}
                    </td>
                    <td style="text-align: center;">{{ $item->waktu_mulai }}</td>

                    <td style="text-align: center;">
                        {{ Carbon::parse($item->tanggal_selesai)->translatedFormat('l, d F Y') }}
                    </td>
                    <td style="text-align: center;">{{ $item->waktu_selesai }}</td>

                    <td>{{ $item->PJ_kegiatan }}</td>
                    <td>{{ $item->kontak_PJ_kegiatan }}</td>
                    <td style="text-align: center;">{{ ucfirst($item->status) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
