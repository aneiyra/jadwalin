<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Export Eskul & Jurusan</title>
    <style>
        body {
            font-family: Poppins, sans-serif;
            font-size: 12px;
            margin: 20px;
        }

        h2 {
            text-align: center;
            margin-bottom: 20px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid #000;
            padding: 6px 8px;
        }

        th {
            background: #007BFF;
            color: #fff;
            text-align: center;
            font-weight: bold;
        }

        /* Username & Email rata kiri */
        td.left {
            text-align: left;
        }

        /* PJ, Kontak PJ, Password rata tengah */
        td.center {
            text-align: center;
        }
    </style>
</head>
<body>
    <h2>Data Ekstrakurikuler & Jurusan</h2>

    <table>
        <thead>
            <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Nama PJ</th>
                <th>Kontak PJ</th>
                <th>Password</th>
            </tr>
        </thead>
        <tbody>
            @foreach($data as $d)
            <tr>
                <td class="left">{{ $d->nama }}</td>
                <td class="left">{{ $d->email }}</td>
                <td class="center">{{ $d->PJ }}</td>
                <td class="center">{{ $d->kontak_PJ }}</td>
                <td class="center">{{ $d->password_asli ?? '-' }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
