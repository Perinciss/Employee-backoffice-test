# Employee Backoffice (PeopleDesk)

Mini project backoffice untuk kelola data karyawan, dibuat pakai Angular 19 (standalone components).

## Environment

- Node.js v22.24.0 (minimal v20.19+)
- npm v10.9.9
- Angular v19.2
- TypeScript v5.7

## Cara Menjalankan

```bash
npm install
npm start
```

Setelah jalan, buka `http://localhost:4200`.

Perintah lain:
- `npm run build` — build production
- `npm test` — jalankan unit test

## Akun Login

Login masih pakai data hardcoded di client:

| Username | Password | Role |
| --- | --- | --- |
| `admin` | `password123` | HR Administrator |
| `hr.ops` | `hrpassword` | People Operations |

## Daftar Halaman

1. **Login (`/login`)** — Form login dengan validasi input dan route guard.
2. **Employee List (`/employees`)** — Daftar 105 data dummy karyawan. Ada search multi-parameter (AND), sorting kolom, pagination + pilih jumlah data per halaman, serta tombol Edit dan Delete.
3. **Add Employee (`/employees/add`)** — Form tambah karyawan baru. Semua field wajib diisi, termasuk datetime picker untuk tanggal lahir (maksimal hari ini), validasi email & gaji angka, dan dropdown Group yang bisa di-search (10 opsi).
4. **Edit Employee (`/employees/:username/edit`)** — Form untuk ubah data karyawan yang dipilih, validasinya sama seperti halaman Add. Setelah disimpan muncul notifikasi kuning.
5. **Employee Detail (`/employees/:username`)** — Menampilkan detail data karyawan (gaji diformat `Rp. xx.xxx,xx`). Klik `OK` balik ke list tanpa mereset filter pencarian sebelumnya.
6. **Monthly Attendance (`/attendance`)** — Rekap kehadiran karyawan per bulan (6 bulan terakhir). Bisa filter nama/group dan klik baris untuk lihat detail kehadiran harian dalam 1 bulan.
7. **Leave Requests (`/leave-requests`)** — Daftar pengajuan cuti karyawan. Bisa filter per status/tipe cuti, lalu Approve, Reject, atau Reopen pengajuan.

## Struktur Folder

```text
src/
├── environments/
├── styles/
└── app/
    ├── data/          # data dummy karyawan & group
    ├── models/        # interface & type
    ├── services/      # auth, employee, attendance, leave request, toast
    ├── shared/        # header, searchable select, toast, rupiah pipe
    ├── utils/         # guard, validator, formatter, helper error form
    └── pages/
        ├── login/
        ├── employee-list/
        ├── employee-add/
        ├── employee-edit/
        ├── employee-detail/
        ├── attendance/
        └── leave-requests/
```

## Catatan

- Semua perubahan data (tambah, edit, hapus karyawan, dan ubah status cuti) cuma tersimpan sementara di memory. Kalau halaman di-refresh, data balik lagi ke kondisi awal.
- Untuk field `description`, saya buat jadi teks biasa supaya lebih cocok untuk catatan karyawan.
