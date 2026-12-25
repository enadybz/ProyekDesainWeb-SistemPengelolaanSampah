# Sistem Pengelolaan Sampah

Proyek Akhir Mata Kuliah **Desain Web**: pengembangan website berdasarkan Proyek Akhir **Sistem Basis Data**.
Program Studi Informatika, Fakultas Teknik dan Informatika, Universitas PGRI Semarang.

## Anggota Kelompok (Kelompok 11, Kelas 3D)

| No | Nama | NIM |
|----|------|-----|
| 1 | Gilar Aska P. | 25670116 |
| 2 | Bunga Nadya | 25670117 |

## Tema Sistem

Sistem Pengelolaan Sampah, sama dengan tema proyek akhir Sistem Basis Data.

## Deskripsi Website

Website ini menggambarkan sistem pengelolaan sampah pada proyek Sistem Basis Data. Pengguna dapat melihat dan mengelola data warga, petugas, kendaraan, jenis sampah, TPA, wilayah, jadwal dan rincian pengangkutan, serta iuran kebersihan. Tabel pada website mengikuti 9 entitas pada rancangan ERD dan Relational Model proyek Sistem Basis Data, dengan data contoh yang sama dengan hasil query MySQL pada laporan.

## Teknologi

- **HTML5**: struktur halaman, tabel, formulir, gambar, dan navigasi
- **CSS3**: warna, huruf, jarak, tata letak, dan tampilan responsif
- **Bootstrap 5**: container, grid, navbar, card, button, form, tabel, nav-pills, badge, dan modal
- **JavaScript**: validasi form, pencarian data, tampilan tabel dinamis, detail/ubah/hapus, dan laporan otomatis

## Halaman / Bagian Website

| Bagian | Isi |
|--------|-----|
| Beranda | Nama sistem, penjelasan singkat, dan statistik ringkas |
| Data Utama (data master) | Warga, Petugas, Kendaraan, Jenis Sampah, TPA, Wilayah |
| Kegiatan (data transaksi) | Jadwal Pengangkutan, Rincian Pengangkutan, Iuran |
| Laporan | Total sampah terangkut, iuran terkumpul/belum dibayar, total berat per TPA dan per jenis sampah |
| Tambah Data (formulir) | Tambah atau ubah data pada jenis data yang dipilih |

## Daftar Fitur Interaktif

1. **Navigasi menu** responsif (menjadi hamburger di layar HP) dengan scroll halus ke tiap bagian.
2. **Tampilan data dalam tabel** dengan tab untuk berpindah antar tabel.
3. **Pencarian data** secara langsung saat mengetik.
4. **Detail, ubah, dan hapus data** (simulasi): detail tampil di modal, ubah mengisi formulir, hapus dengan konfirmasi.
5. **Formulir dengan pilihan jenis data**: kolom input berganti otomatis sesuai tabel yang dipilih, dan kolom relasi (misalnya wilayah atau petugas) berupa pilihan dropdown.
6. **Validasi form**: wajib diisi, format nomor telepon, format tahun, angka positif, dan ID tidak boleh kembar.
7. **Laporan otomatis** yang dihitung dari data (jumlah, total berat, total iuran).

## Pembagian Tugas

| Anggota | Tanggung Jawab |
|---------|----------------|
| **Anggota 1: Gilar Aska P.** (Struktur dan Tampilan Website) | Membuat struktur halaman dengan HTML5; membuat navigasi dan susunan halaman (Beranda, Data Utama, Kegiatan, Laporan); mengatur desain dengan CSS3 dan Bootstrap 5; memastikan tampilan rapi dan responsif di laptop maupun smartphone |
| **Anggota 2: Bunga Nadya** (Fitur dan Interaksi Website) | Membuat formulir input data; membuat fitur JavaScript (validasi, pencarian, detail, simulasi tambah/ubah/hapus); menguji fungsi tombol, formulir, dan interaksi halaman; membantu mengintegrasikan dan memperbaiki seluruh halaman |

## Cara Menjalankan Website

1. Buka repository di GitHub, klik **Code → Download ZIP**, lalu ekstrak file ZIP tersebut.
   (Atau gunakan `git clone https://github.com/enadybz/ProyekDesainWeb-SistemPengelolaanSampah.git`)
2. Buka folder hasil ekstrak, lalu klik dua kali file `index.html`
   (atau seret ke browser seperti Chrome/Edge).
3. Website berjalan tanpa instalasi tambahan. **Diperlukan koneksi internet** untuk memuat Bootstrap dan Bootstrap Icons dari CDN.

## Repository
https://github.com/enadybz/ProyekDesainWeb-SistemPengelolaanSampah
