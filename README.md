# Undangan Pernikahan — D. Five & Risma

Undangan digital satu halaman (mobile-first), HTML + CSS + JavaScript tanpa build tool.
Semua teks undangan diambil dari **satu file data**: `assets/konten.js`.

## Buka di VS Code

1. Buka VS Code → **File → Open Folder…** → pilih folder undangan ini.
   (Atau dari terminal di folder ini: `code .`)
2. Buka `assets/konten.js` — di sinilah semua teks diedit.
3. Simpan dengan **Ctrl + S**, lalu refresh halaman undangan di browser.

## File penting

| File | Isinya | Perlu diedit? |
|---|---|---|
| `assets/konten.js` | **Semua teks**: nama, tanggal, acara, alamat, maps, nomor WA, ucapan | ✅ Ya, di sini saja |
| `assets/img/` | Foto cover + galeri | ✅ Ya (ganti filenya) |
| `assets/styles.css` | Warna, font, jarak, ukuran | Hanya kalau mau ubah desain |
| `index.html` | Struktur halaman | Tidak (teks bawaan hanya cadangan) |
| `assets/app.js` | Countdown, RSVP, animasi | Tidak |

Teks di `index.html` adalah cadangan kalau `konten.js` gagal dimuat. Nilai di `konten.js`
selalu menang, jadi kalau ada yang tidak berubah, cek apakah kamu mengedit file yang benar.

## Ganti teks

Contoh bagian yang paling sering diubah:

```js
cover: {
  panggilanPria: 'Raka',            // nama di cover
  panggilanWanita: 'Nadia',
  tanggal: 'Sabtu, 12 Desember 2026',
  catatan: 'Mohon maaf apabila ada kesalahan penulisan nama dan gelar',
},

mempelai: {
  pria: {
    nama: 'Raka Aditya Pratama',
    keterangan: 'Putra pertama dari\nBpk. Hendra Pratama & Ibu Sri Wahyuni',
  },
  ...
},
```

- Ganti hanya isi di dalam tanda kutip `'...'`.
- Jangan ubah nama properti (`nama:`, `tanggal:`, dst.) atau tanda baca di luarnya.
- `\n` artinya baris baru — dipakai memisahkan "Putra pertama dari" dan nama orang tua.
- Kalau teksmu mengandung tanda kutip tunggal, tulis `\'` atau pakai tanda kutip ganda.

## Tanggal countdown & nomor WhatsApp

```js
countdown: {
  target: '2026-12-12T08:00:00+07:00',   // tahun-bulan-tanggal T jam:menit:detik +07:00 (WIB)
  tanggal: 'Sabtu, 12 Desember 2026 · Bandung',  // teks di bawah kotak countdown
},

whatsapp: '6281234567890',   // 62 + nomor tanpa 0, tanpa +, tanpa spasi
```

Jam di `target` sebaiknya jam mulai acara. Setelah waktu itu lewat, countdown menampilkan `00`.

## Ganti foto cover

Timpa file `assets/img/hero.jpg` dengan foto baru (portrait, mis. 1000 × 1400 px).
Simpan sebagai JPG kualitas ~80, lebar ±1200 px agar ringan di HP.

## Galeri (tambah / kurangi foto)

Foto galeri diatur lewat daftar `galeri` di `assets/konten.js`, bukan di `index.html`:

```js
galeri: [
  { src: 'assets/img/gallery-1.jpeg', alt: 'Keterangan foto' },
  { src: 'assets/img/gallery-2.jpeg', alt: 'Keterangan foto' },
],
```

Cara menambah foto:

1. Simpan file fotonya di `assets/img/` (mis. `gallery-4.jpeg`, lebar ±1200 px).
2. Tambah satu baris `{ src: 'assets/img/gallery-4.jpeg', alt: '...' },` di daftar itu.
3. Simpan, refresh, lalu push.

Foto **pertama** tampil besar (16:10), foto berikutnya mengisi dua kolom (4:3). Jumlah
foto bebas; `alt` adalah teks pengganti kalau foto gagal dimuat (baiknya diisi singkat).

## Musik latar

1. Simpan file lagu di `assets/` dengan nama **`musik.mp3`** (mp3 paling aman untuk semua HP).
2. Ukuran ideal di bawah ±3 MB supaya tamu tidak menunggu lama.

Di `assets/konten.js`:

```js
musik: {
  src: 'assets/musik.mp3',  // kosongkan ('') untuk mematikan musik
  volume: 0.55,             // 0 - 1
},
```

Browser HP tidak mengizinkan suara berbunyi sendiri, jadi musik mulai diputar saat tamu
menekan **Buka Undangan** (itu sentuhan pertama dari tamu). Tombol bulat di kanan bawah
untuk mematikan/menyalakan musik. Kalau file `musik.mp3` belum ada, tombolnya otomatis
disembunyikan — jadi undangan tetap rapi sebelum lagunya diunggah.

## Nomor rekening / amplop digital

Isi daftar `rekening` di `assets/konten.js`:

```js
rekening: {
  judul: 'Amplop Digital',
  lead: 'Doa restu Bapak/Ibu/Saudara sudah lebih dari cukup bagi kami...',
  daftar: [
    { bank: 'BCA', nomor: '1234567890', atasNama: 'D. Five Zulkhaidir' },
    { bank: 'Mandiri', nomor: '0987654321', atasNama: 'Risma Raisa Evania' },
  ],
},
```

Setiap rekening tampil sebagai kartu dengan tombol **Salin Nomor**. Selama `daftar` masih
kosong, bagian ini tidak muncul sama sekali di undangan. Nomor ditulis sebagai teks (boleh
pakai spasi/tanda hubung, mis. `1234 5678 90`) — yang disalin persis seperti yang ditulis.

## Acara: akad & resepsi

Kartu acara dibuat otomatis dari daftar `acara`. Acara yang `nama` **dan** `alamat`-nya
kosong tidak ditampilkan, dan judul bagiannya mengikuti acara yang tampil. Karena itu akad
yang belum dipakai cukup dibiarkan kosong; kalau nanti mau ditampilkan, isi `nama` dan
`alamat`-nya.

## Ubah warna

Di bagian paling atas `assets/styles.css`:

```css
:root {
  --cream: #f7f3ec;      /* latar utama */
  --sage: #5c7361;       /* aksen hijau */
  --sage-dark: #3d4f43;  /* tombol & blok gelap */
  --gold: #b3924f;       /* aksen emas */
}
```

## Lihat hasilnya

- Dengan server preview: jalankan `bun run dev-server.js` di folder ini, buka `http://127.0.0.1:5178/`.
- Tanpa server: klik dua kali `index.html` (butuh internet untuk font Google).

Server tidak meng-cache file, jadi cukup refresh setelah menyimpan.

## Link personalisasi tamu

Tambahkan `?to=` di belakang link, contoh:

```
http://127.0.0.1:5178/?to=Keluarga%20Bapak%20Santoso
```

Spasi ditulis `%20`. Baris "Kepada …" muncul otomatis di cover, dan nama mempelai
pada pesan WhatsApp ikut menyesuaikan data di `konten.js`.

## RSVP: Google Forms + Google Sheets

1. Buat form di [forms.google.com](https://forms.google.com) dengan pertanyaan:
   **Nama**, **Kehadiran** (Hadir / Tidak hadir), **Jumlah tamu** (1–4), **Ucapan** (opsional).
2. Tab **Responses** → ikon Sheets → **Link to Sheets** agar semua jawaban otomatis masuk spreadsheet.
3. Klik **Send → Link** (atau *shorten URL*), salin link `https://forms.gle/...`.
4. Tempel di `assets/konten.js`:

```js
rsvp: {
  formUrl: 'https://forms.gle/xxxxxxxxxxxxxxxx',  // tombol "Isi Formulir RSVP" muncul setelah diisi
  formLabel: 'Isi Formulir RSVP',
  ...
},
```

Selama `formUrl` masih kosong, tombol Google Form dan kata "atau" disembunyikan, dan tamu
hanya melihat form WhatsApp. Keduanya bisa dipakai bersamaan: Google Form untuk rekap,
WhatsApp untuk tamu yang ingin balas langsung.

## Hosting gratis di GitHub Pages

Semua path di undangan ini relatif (`assets/...`), jadi aman diakses dari subfolder
`https://username.github.io/nama-repo/`.

1. Buat repo baru di GitHub (boleh **Public**), jangan centang README/gitignore.
2. Di folder undangan ini:

```bash
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git branch -M main
git push -u origin main
```

3. Di repo: **Settings → Pages → Build and deployment** → Source: **Deploy from a branch**,
   Branch: **main**, folder: **/ (root)** → **Save**.
4. Tunggu 1–2 menit, undangan aktif di `https://USERNAME.github.io/NAMA-REPO/`.

File `.nojekyll` sudah ada di repo (memastikan semua file disajikan apa adanya), dan
`.gitignore` mencegah log server serta file kerja lokal ikut terunggah. `dev-server.js`
tidak dipakai GitHub Pages — hanya untuk preview di komputer sendiri.

Repo **Public** berarti kode undangan bisa dilihat siapa saja (isinya hanya teks undangan,
tanpa data tamu). Kalau ingin privat, GitHub Pages butuh paket berbayar.
