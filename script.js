const data = {
  wilayah: [
    { id_wilayah: 'R01', nama_wilayah: 'RW1', kelurahan: 'Sendangharjo', kecamatan: 'Karangrayung' },
    { id_wilayah: 'R02', nama_wilayah: 'RW2', kelurahan: 'Mojoagung', kecamatan: 'Karangrayung' },
    { id_wilayah: 'R03', nama_wilayah: 'RW3', kelurahan: 'Karangjati', kecamatan: 'Karangrayung' }
  ],
  warga: [
    { id_warga: 'W01', nama: 'Bella N.', alamat: 'Jl Nasa No 4', no_telp: '+62839248323', id_wilayah: 'R01', tgl_daftar: '2020-10-12' },
    { id_warga: 'W02', nama: 'Zeyta N.', alamat: 'Jl Nasa No 6', no_telp: '+62839232351', id_wilayah: 'R01', tgl_daftar: '2020-09-13' },
    { id_warga: 'W03', nama: 'Tono S.', alamat: 'Jl Nasa No 8', no_telp: '+62839297369', id_wilayah: 'R02', tgl_daftar: '2020-09-02' },
    { id_warga: 'W04', nama: 'Rion K.', alamat: 'Jl Nasa No 11', no_telp: '+62839293234', id_wilayah: 'R02', tgl_daftar: '2021-01-15' }
  ],
  petugas: [
    { id_petugas: 'P01', nama: 'Budi', no_telp: '+62851729062', alamat: 'Semarang', jabatan: 'Pg. Kebersihan' },
    { id_petugas: 'P02', nama: 'Andi', no_telp: '+62851732730', alamat: 'Semarang', jabatan: 'Supir' },
    { id_petugas: 'P03', nama: 'Siti', no_telp: '+62851724343', alamat: 'Semarang', jabatan: 'Pg. Kebersihan' }
  ],
  kendaraan: [
    { id_kendaraan: 'K01', plat_nomor: 'AD 2304 HI', jenis_kendaraan: 'Truk', kapasitas_kg: 800 },
    { id_kendaraan: 'K02', plat_nomor: 'B 5678 NA', jenis_kendaraan: 'Pickup', kapasitas_kg: 300 },
    { id_kendaraan: 'K03', plat_nomor: 'H 6783 LA', jenis_kendaraan: 'Viar', kapasitas_kg: 150 }
  ],
  jenis_sampah: [
    { id_jenis: 'JS01', nama_jenis: 'Sisa Makanan', kategori: 'Organik' },
    { id_jenis: 'JS02', nama_jenis: 'Plastik', kategori: 'Anorganik' },
    { id_jenis: 'JS03', nama_jenis: 'Kertas', kategori: 'Anorganik' }
  ],
  tpa: [
    { id_tpa: 'TPA01', nama_tpa: 'Benowo', lokasi: 'Surabaya', kapasitas_ton: 1600 },
    { id_tpa: 'TPA02', nama_tpa: 'Jatibarang', lokasi: 'Semarang', kapasitas_ton: 100 },
    { id_tpa: 'TPA03', nama_tpa: 'Sarimukti', lokasi: 'Bandung', kapasitas_ton: 1000 }
  ],
  jadwal_pengangkutan: [
    { id_jadwal: 'JD01', id_wilayah: 'R01', id_kendaraan: 'K01', id_petugas: 'P01', hari: 'Selasa', tanggal: '2026-08-11' },
    { id_jadwal: 'JD02', id_wilayah: 'R02', id_kendaraan: 'K02', id_petugas: 'P02', hari: 'Kamis', tanggal: '2026-08-13' },
    { id_jadwal: 'JD03', id_wilayah: 'R03', id_kendaraan: 'K03', id_petugas: 'P03', hari: 'Sabtu', tanggal: '2026-08-15' },
    { id_jadwal: 'JD04', id_wilayah: 'R01', id_kendaraan: 'K02', id_petugas: 'P02', hari: 'Selasa', tanggal: '2026-08-11' }
  ],
  detail_pengangkutan: [
    { id_detail: 'DT01', id_jadwal: 'JD01', id_jenis: 'JS01', id_tpa: 'TPA01', berat_kg: 120 },
    { id_detail: 'DT02', id_jadwal: 'JD02', id_jenis: 'JS02', id_tpa: 'TPA01', berat_kg: 45 },
    { id_detail: 'DT03', id_jadwal: 'JD03', id_jenis: 'JS01', id_tpa: 'TPA02', berat_kg: 150 },
    { id_detail: 'DT04', id_jadwal: 'JD04', id_jenis: 'JS03', id_tpa: 'TPA02', berat_kg: 80 }
  ],
  iuran: [
    { id_iuran: 'IR01', id_warga: 'W01', bulan: '7', tahun: '2026', jumlah_tagihan: 25000, tgl_bayar: '2026-07-03', status_bayar: 'Lunas' },
    { id_iuran: 'IR02', id_warga: 'W02', bulan: '7', tahun: '2026', jumlah_tagihan: 25000, tgl_bayar: '2026-07-29', status_bayar: 'Lunas' },
    { id_iuran: 'IR03', id_warga: 'W01', bulan: '8', tahun: '2026', jumlah_tagihan: 25000, tgl_bayar: '2026-08-09', status_bayar: 'Lunas' },
    { id_iuran: 'IR04', id_warga: 'W02', bulan: '8', tahun: '2026', jumlah_tagihan: 25000, tgl_bayar: '2026-08-20', status_bayar: 'Lunas' },
    { id_iuran: 'IR05', id_warga: 'W03', bulan: '8', tahun: '2026', jumlah_tagihan: 25000, tgl_bayar: null, status_bayar: 'Belum Bayar' }
  ]
};

const judulTabel = {
  warga: 'Warga', petugas: 'Petugas', kendaraan: 'Kendaraan', jenis_sampah: 'Jenis Sampah',
  tpa: 'TPA', wilayah: 'Wilayah',
  jadwal_pengangkutan: 'Jadwal Pengangkutan', detail_pengangkutan: 'Rincian Pengangkutan', iuran: 'Iuran'
};

const bagian = {
  utama:    { tabel: ['warga', 'petugas', 'kendaraan', 'jenis_sampah', 'tpa', 'wilayah'], aktif: 'warga' },
  kegiatan: { tabel: ['jadwal_pengangkutan', 'detail_pengangkutan', 'iuran'], aktif: 'jadwal_pengangkutan' }
};

const judulKolom = {
  id_warga: 'ID Warga', id_petugas: 'ID Petugas', id_kendaraan: 'ID Kendaraan', id_jenis: 'ID Jenis',
  id_tpa: 'ID TPA', id_wilayah: 'ID Wilayah', id_jadwal: 'ID Jadwal', id_detail: 'ID Rincian', id_iuran: 'ID Iuran',
  nama: 'Nama', alamat: 'Alamat', no_telp: 'No. Telepon', tgl_daftar: 'Tanggal Daftar', jabatan: 'Jabatan',
  plat_nomor: 'Plat Nomor', jenis_kendaraan: 'Jenis Kendaraan', kapasitas_kg: 'Kapasitas (kg)',
  nama_jenis: 'Nama Jenis', kategori: 'Kategori', nama_tpa: 'Nama TPA', lokasi: 'Lokasi', kapasitas_ton: 'Kapasitas (ton)',
  nama_wilayah: 'Nama Wilayah', kelurahan: 'Kelurahan', kecamatan: 'Kecamatan',
  hari: 'Hari', tanggal: 'Tanggal', berat_kg: 'Berat (kg)',
  bulan: 'Bulan', tahun: 'Tahun', jumlah_tagihan: 'Jumlah Tagihan', tgl_bayar: 'Tanggal Bayar', status_bayar: 'Status Bayar'
};

const relasi = {
  id_wilayah:   { tabel: 'wilayah',             judul: 'Wilayah' },
  id_warga:     { tabel: 'warga',               judul: 'Warga' },
  id_petugas:   { tabel: 'petugas',             judul: 'Petugas' },
  id_kendaraan: { tabel: 'kendaraan',           judul: 'Kendaraan' },
  id_jenis:     { tabel: 'jenis_sampah',        judul: 'Jenis Sampah' },
  id_tpa:       { tabel: 'tpa',                 judul: 'TPA' },
  id_jadwal:    { tabel: 'jadwal_pengangkutan', judul: 'Jadwal' }
};

const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const semua = daftar => daftar.map(x => ({ nilai: x, teks: x }));

const pilihan = {
  kategori:     semua(['Organik', 'Anorganik']),
  hari:         semua(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']),
  status_bayar: semua(['Lunas', 'Belum Bayar']),
  bulan:        namaBulan.map((n, i) => ({ nilai: String(i + 1), teks: n }))
};

let idDiedit = null;  

const $ = id => document.getElementById(id);
const daftarKolom = {};
Object.keys(data).forEach(t => daftarKolom[t] = Object.keys(data[t][0]));
const kolomDari = tabel => daftarKolom[tabel];
const kunciDari = tabel => kolomDari(tabel)[0];       

const rupiah = n => 'Rp' + Number(n).toLocaleString('id-ID');
const total = (arr, k) => arr.reduce((t, b) => t + b[k], 0);
const tanggalIndo = iso => { const [t, b, h] = iso.split('-'); return `${Number(h)} ${namaBulan[b - 1]} ${t}`; };

const esc = teks => String(teks).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const adalahRelasi = (tabel, k) => relasi[k] && k !== kunciDari(tabel);
const labelKolom = (tabel, k) => adalahRelasi(tabel, k) ? relasi[k].judul : (judulKolom[k] || k);

function tipeInput(k) {
  if (k.startsWith('tgl') || k === 'tanggal') return 'date';
  if (/_kg$|_ton$|jumlah_tagihan/.test(k)) return 'number';
  return 'text';
}

function labelRelasi(k, id) {
  const tabel = relasi[k].tabel;
  const b = data[tabel].find(r => r[kunciDari(tabel)] === id);
  if (!b) return id;
  switch (tabel) {
    case 'wilayah':      return `${b.nama_wilayah} - ${b.kelurahan}`;
    case 'warga':
    case 'petugas':      return b.nama;
    case 'kendaraan':    return `${b.jenis_kendaraan} (${b.plat_nomor})`;
    case 'jenis_sampah': return b.nama_jenis;
    case 'tpa':          return b.nama_tpa;
    default: {           
      const w = data.wilayah.find(x => x.id_wilayah === b.id_wilayah);
      return `${id} - ${w ? w.nama_wilayah : b.id_wilayah}, ${tanggalIndo(b.tanggal)}`;
    }
  }
}

function teksNilai(tabel, k, v) {
  if (v === null || v === undefined || v === '') return '-';
  if (adalahRelasi(tabel, k)) return labelRelasi(k, v);
  if (k === 'bulan') return namaBulan[Number(v) - 1] || v;
  if (k === 'tgl_daftar' || k === 'tgl_bayar' || k === 'tanggal') return tanggalIndo(v);
  if (k === 'jumlah_tagihan') return rupiah(v);
  return String(v);
}

function selNilai(tabel, k, v) {
  if (k === 'status_bayar') return `<span class="badge text-bg-${v === 'Lunas' ? 'success' : 'warning'}">${esc(v)}</span>`;
  return esc(teksNilai(tabel, k, v));
}

function idBerikutnya(tabel) {
  const ids = data[tabel].map(r => r[kunciDari(tabel)]);
  const m = ids.length && ids[ids.length - 1].match(/^([A-Za-z]+)(\d+)$/);
  if (!m) return '';
  const terbesar = Math.max(...ids.map(x => Number((x.match(/\d+$/) || [0])[0])));
  return m[1] + String(terbesar + 1).padStart(m[2].length, '0');
}

function tampilTabel(b) {
  const tabel = bagian[b].aktif;
  const kata = $('cari-' + b).value.toLowerCase();
  const kolom = kolomDari(tabel), kunci = kunciDari(tabel);

  $('tab-' + b).innerHTML = bagian[b].tabel.map(t =>
    `<li class="nav-item"><button class="nav-link ${t === tabel ? 'active' : ''}" data-bagian="${b}" data-tabel="${t}">${judulTabel[t]}</button></li>`
  ).join('');

  const baris = data[tabel].filter(r =>
    kolom.map(k => teksNilai(tabel, k, r[k])).concat(Object.values(r)).join(' ').toLowerCase().includes(kata));

  const kepala = '<th>No</th>' + kolom.map(k => `<th>${esc(labelKolom(tabel, k))}</th>`).join('') + '<th>Aksi</th>';
  const isi = baris.length === 0
    ? `<tr><td colspan="${kolom.length + 2}" class="text-center text-muted">Data tidak ditemukan.</td></tr>`
    : baris.map((r, i) => {
        const id = esc(r[kunci]);
        return `<tr><td>${i + 1}</td>${kolom.map(k => `<td>${selNilai(tabel, k, r[k])}</td>`).join('')}
          <td class="text-nowrap">
            <button class="btn btn-sm btn-outline-success" data-aksi="detail" data-tabel="${tabel}" data-id="${id}">Detail</button>
            <button class="btn btn-sm btn-outline-primary" data-aksi="ubah" data-tabel="${tabel}" data-id="${id}">Ubah</button>
            <button class="btn btn-sm btn-outline-danger" data-aksi="hapus" data-tabel="${tabel}" data-id="${id}">Hapus</button>
          </td></tr>`;
      }).join('');

  $('tabel-' + b).innerHTML = `<thead class="table-light"><tr>${kepala}</tr></thead><tbody>${isi}</tbody>`;
}

document.addEventListener('click', e => {
  const tombol = e.target.closest('button[data-bagian], button[data-aksi]');
  if (!tombol) return;
  if (tombol.dataset.bagian) {
    bagian[tombol.dataset.bagian].aktif = tombol.dataset.tabel;
    tampilTabel(tombol.dataset.bagian);
  } else {
    aksi(tombol.dataset.aksi, tombol.dataset.tabel, tombol.dataset.id);
  }
});

function aksi(jenis, tabel, id) {
  const kunci = kunciDari(tabel);
  const baris = data[tabel].find(r => r[kunci] === id);

  if (jenis === 'detail') {
    $('judul-detail').textContent = 'Detail ' + judulTabel[tabel];
    $('isi-detail').innerHTML = '<dl class="row mb-0">' + kolomDari(tabel).map(k =>
      `<dt class="col-5">${esc(labelKolom(tabel, k))}</dt><dd class="col-7">${selNilai(tabel, k, baris[k])}</dd>`).join('') + '</dl>';
    new bootstrap.Modal($('modal-detail')).show();
  } else if (jenis === 'ubah') {
    $('pilih-jenis').value = tabel;
    idDiedit = id;
    buatForm(tabel, baris);
    $('pesan-form').classList.add('d-none');
    $('tambah-data').scrollIntoView({ behavior: 'smooth' });
  } else if (confirm(`Hapus data ${id}? (simulasi)`)) {
    data[tabel] = data[tabel].filter(r => r[kunci] !== id);
    tampilSemua();
  }
}

function buatInput(tabel, k, nilai, terkunci) {
  let opsi = null;
  if (adalahRelasi(tabel, k)) {
    const tujuan = relasi[k].tabel;
    opsi = data[tujuan].map(r => ({ nilai: r[kunciDari(tujuan)], teks: labelRelasi(k, r[kunciDari(tujuan)]) }));
  } else if (pilihan[k]) {
    opsi = pilihan[k];
  }

  if (opsi) {  
    return `<select id="f-${k}" class="form-select"><option value="">-- Pilih --</option>` +
      opsi.map(o => `<option value="${esc(o.nilai)}" ${String(o.nilai) === String(nilai) ? 'selected' : ''}>${esc(o.teks)}</option>`).join('') + '</select>';
  }
  return `<input id="f-${k}" type="${tipeInput(k)}" class="form-control" value="${esc(nilai)}" ${terkunci ? 'readonly' : ''}>`;
}

function buatForm(tabel, baris = null) {
  const kunci = kunciDari(tabel);
  const awal = baris || { [kunci]: idBerikutnya(tabel) };   
  $('judul-form').textContent = (baris ? 'Ubah Data ' : 'Tambah Data ') + judulTabel[tabel];
  $('tombol-simpan').textContent = baris ? 'Simpan Perubahan' : 'Simpan Data';
  $('kolom-form').innerHTML = kolomDari(tabel).map(k => `
    <div class="col-md-6">
      <label class="form-label" for="f-${k}">${esc(labelKolom(tabel, k))}${k === 'tgl_bayar' ? '' : ' *'}</label>
      ${buatInput(tabel, k, awal[k] ?? '', baris && k === kunci)}
      <div class="invalid-feedback"></div>
    </div>`).join('');
}

function periksa(tabel, k, nilai) {
  if (nilai === '') return k === 'tgl_bayar' ? '' : 'Wajib diisi.';
  if (k === 'no_telp' && !/^\+?[0-9\s]{9,15}$/.test(nilai)) return 'Format nomor telepon tidak valid.';
  if (k === 'tahun' && !/^\d{4}$/.test(nilai)) return 'Tahun harus 4 angka, contoh 2026.';
  if (tipeInput(k) === 'number' && (isNaN(nilai) || Number(nilai) < 0)) return 'Harus berupa angka positif.';
  if (k === kunciDari(tabel) && !idDiedit && data[tabel].some(r => r[k] === nilai)) return 'ID sudah dipakai.';
  return '';
}

$('form-data').addEventListener('submit', e => {
  e.preventDefault();
  const tabel = $('pilih-jenis').value, kunci = kunciDari(tabel);
  const barisBaru = {};
  let valid = true;

  kolomDari(tabel).forEach(k => {
    const input = $('f-' + k), nilai = input.value.trim();
    const pesan = periksa(tabel, k, nilai);
    input.classList.toggle('is-invalid', pesan !== '');
    input.nextElementSibling.textContent = pesan;
    if (pesan) valid = false;
    barisBaru[k] = nilai === '' ? null : (tipeInput(k) === 'number' ? Number(nilai) : nilai);
  });
  if (!valid) return;

  if (idDiedit) data[tabel][data[tabel].findIndex(r => r[kunci] === idDiedit)] = barisBaru;
  else data[tabel].push(barisBaru);

  $('pesan-form').textContent = `Data ${barisBaru[kunci]} berhasil ${idDiedit ? 'diubah' : 'ditambahkan'} ke tabel ${judulTabel[tabel]}. (Simulasi, belum tersimpan ke database.)`;
  $('pesan-form').classList.remove('d-none');
  idDiedit = null;
  buatForm(tabel);
  tampilSemua();
});

$('pilih-jenis').addEventListener('change', e => { idDiedit = null; $('pesan-form').classList.add('d-none'); buatForm(e.target.value); });
$('tombol-reset').addEventListener('click', () => { idDiedit = null; buatForm($('pilih-jenis').value); $('pesan-form').classList.add('d-none'); });
$('cari-utama').addEventListener('input', () => tampilTabel('utama'));
$('cari-kegiatan').addEventListener('input', () => tampilTabel('kegiatan'));


const kartu = (ikon, judul, isi) =>
  `<div class="col-6 col-lg-3"><div class="kartu-angka"><i class="bi ${ikon}"></i><h4 class="fw-bold mb-0">${isi}</h4><small>${judul}</small></div></div>`;

const beratPer = (kolom, id) => total(data.detail_pengangkutan.filter(d => d[kolom] === id), 'berat_kg');

function tampilLaporan() {
  const lunas = data.iuran.filter(i => i.status_bayar === 'Lunas');

  $('statistik-beranda').innerHTML =
    kartu('bi-people', 'Warga', data.warga.length) +
    kartu('bi-person-badge', 'Petugas', data.petugas.length) +
    kartu('bi-truck', 'Kendaraan', data.kendaraan.length) +
    kartu('bi-geo-alt', 'TPA', data.tpa.length);

  $('statistik-laporan').innerHTML =
    kartu('bi-box-seam', 'Sampah Terangkut', total(data.detail_pengangkutan, 'berat_kg') + ' kg') +
    kartu('bi-calendar-check', 'Jadwal Pengangkutan', data.jadwal_pengangkutan.length) +
    kartu('bi-cash-coin', 'Iuran Terkumpul', rupiah(total(lunas, 'jumlah_tagihan'))) +
    kartu('bi-exclamation-circle', 'Iuran Belum Dibayar', data.iuran.length - lunas.length);

  $('laporan-tpa').innerHTML = '<thead class="table-light"><tr><th>TPA</th><th>Lokasi</th><th>Total (kg)</th></tr></thead><tbody>' +
    data.tpa.map(t => `<tr><td>${esc(t.nama_tpa)}</td><td>${esc(t.lokasi)}</td><td>${beratPer('id_tpa', t.id_tpa)}</td></tr>`).join('') + '</tbody>';

  $('laporan-jenis').innerHTML = '<thead class="table-light"><tr><th>Jenis Sampah</th><th>Kategori</th><th>Total (kg)</th></tr></thead><tbody>' +
    data.jenis_sampah.map(j => `<tr><td>${esc(j.nama_jenis)}</td><td>${esc(j.kategori)}</td><td>${beratPer('id_jenis', j.id_jenis)}</td></tr>`).join('') + '</tbody>';
}

function tampilSemua() { tampilTabel('utama'); tampilTabel('kegiatan'); tampilLaporan(); }
$('pilih-jenis').innerHTML = Object.keys(judulTabel).map(t => `<option value="${t}">${judulTabel[t]}</option>`).join('');
buatForm('warga');
tampilSemua();