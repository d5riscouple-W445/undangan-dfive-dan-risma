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
| `assets/img/` | Foto cover, galeri, basmalah, QR lokasi | ✅ Ya (ganti filenya) |
| `apps-script/Code.gs` | Kode penampung RSVP ke Google Sheets | Hanya sekali, saat menyiapkan RSVP |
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
  { src: 'assets/img/gallery-2.jpeg', alt: 'Keterangan foto' },
  { src: 'assets/img/gallery-4.jpeg', alt: 'Keterangan foto' },
],
```

Cara menambah foto:

1. Simpan file fotonya di `assets/img/` (mis. `gallery-4.jpeg`, lebar ±1200 px).
2. Tambah satu baris `{ src: 'assets/img/gallery-4.jpeg', alt: '...' },` di daftar itu.
3. Simpan, refresh, lalu push.

Foto **pertama** tampil besar (16:10), foto berikutnya mengisi dua kolom (4:3). Jumlah
foto bebas; `alt` adalah teks pengganti kalau foto gagal dimuat (baiknya diisi singkat).
Saat ini terpasang 8 foto (`assets/img/gallery-2.jpeg` … `gallery-9.jpeg`); foto pembuka
memakai `gallery-3.jpeg`. Urutan tampil mengikuti urutan baris di daftar `galeri`.

## Basmalah di atas kutipan

Gambar kaligrafi basmalah ada di `assets/img/basmalah.png` (PNG latar transparan) dan
tampil paling atas setelah tombol **Buka Undangan**. Ganti gambarnya dengan menimpa file
tersebut — ukurannya diatur lewat `.basmalah` di `assets/styles.css`.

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
menekan **Buka Undangan** (itu sentuhan pertama dari tamu). File musik sengaja tidak
diunduh lebih awal, sehingga halaman pembuka tetap ringan; baru setelah tombol ditekan
lagu mulai diambil dari server. Tombol bulat di kanan bawah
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

## Acara (akad, resepsi, pengajian)

Satu blok `{ ... }` di daftar `acara` = satu kartu di halaman. Sekarang ada tiga kartu:
Akad Nikah, Resepsi, dan Pengajian Umum. Acara yang `nama` **dan** `alamat`-nya kosong
tidak ditampilkan, jadi blok yang belum dipakai cukup dibiarkan kosong.

Karena semua acara bertempat di rumah mempelai wanita, alamat lengkap ditulis sekali di
kartu pertama dan kartu berikutnya hanya memuat nama tempatnya. Kalau semua kartu memakai
`nama` tempat yang sama, undangan otomatis menambahkan catatan kecil di bawah kartu bahwa
lokasinya sama. Setiap baris di `jam` (dipisah `\n`) tampil sebagai baris baru.

## QR lokasi

Di bawah tombol **Buka Lokasi di Google Maps** ada kotak berisi kode QR lokasi
(`assets/img/qr-maps.png`). Gambar ini dibuat sekali dari link `maps.link`. Kalau link
lokasinya berubah, buat ulang gambarnya — mis. lewat situs pembuat QR gratis — lalu timpa
file `assets/img/qr-maps.png` (PNG persegi, latar putih). Teks "Pindai untuk membuka
lokasi" ada di `index.html` bagian `maps__qr`.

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

Setiap tamu bisa mendapat link sendiri dengan tambahan `?to=` di belakang alamat undangan, contoh:

```
https://d5riscouple-w445.github.io/undangan-dfive-dan-risma/?to=Keluarga%20Bapak%20Santoso
```

Spasi ditulis `%20`. Selama `?to=` ada, cover menampilkan sapaan berformat:

```
Kepada Yth,
Bapak/Ibu/Saudara/i
Budi Santoso
di Bandung
```

Tiga baris teksnya diatur di bagian `tamu` pada `assets/konten.js` (`pembuka`, `sapaan`,
`tempat`) — kosongkan salah satunya kalau tidak ingin baris itu tampil. Baris sapaan ini
rata tengah dan hanya muncul pada link yang memakai `?to=`; link biasa tetap seperti semula.

Dua hal yang ikut memakai nama dari link:

- Kolom **Nama** di form RSVP terisi otomatis (tamu masih bisa mengubahnya).
- Kolom **Tamu (link)** di sheet `RSVP` mencatat nama tersebut saat tamu mengirim konfirmasi.

### Membuat link untuk banyak tamu sekaligus

Membuat link satu per satu terlalu lama kalau tamunya puluhan. Ada alat bantu lokal bernama
**`buat-link.html`** di folder undangan ini:

1. Buka file `buat-link.html` dengan klik dua kali (langsung jalan di browser, tanpa server).
2. Tempel daftar nama, satu nama per baris, lalu tekan **Buat Link**.
3. Setiap nama menghasilkan link undangan sendiri dan pesan WhatsApp siap kirim.
   Tombol **Salin Link**, **Salin Pesan**, atau **Buka WhatsApp** ada di tiap baris;
   **Salin Semua Link** / **Salin Semua Pesan** untuk sekaligus.

Alamat undangan dan template pesan tersimpan di browser (localStorage), jadi cukup diisi
sekali. File ini sengaja masuk `.gitignore` — hanya ada di laptop, tidak pernah ikut
terunggah ke GitHub Pages.

### Membuka alat ini dari HP

Ada dua cara, pilih yang paling nyaman:

**Cara 1 — kirim filenya ke HP (paling sederhana, tanpa server).**
`buat-link.html` adalah satu file mandiri (HTML + CSS + JS jadi satu), jadi bisa dibuka
di browser HP tanpa internet dan tanpa server.

1. Kirim file `buat-link.html` ke HP: WhatsApp ke diri sendiri, Google Drive, email, atau kabel USB.
2. Buka file itu di HP — pilih **buka dengan Chrome/Safari** (bukan aplikasi lain).
   URL-nya akan berawalan `file:///…`, dan itu normal.

Catatan: isian tersimpan di browser masing-masing perangkat. Kalau mengisi di HP, isian
di laptop tidak ikut berubah.

**Cara 2 — buka lewat Wi-Fi rumah (tanpa memindah file).**
HP dan laptop harus tersambung ke Wi-Fi yang sama, dan server harus mendengarkan alamat
jaringan laptop (bukan `127.0.0.1`, yang hanya bisa dibuka dari laptop itu sendiri).

1. Cari alamat IP laptop: jalankan `ipconfig` di Command Prompt, lihat **IPv4 Address**
   pada adapter yang tersambung (mis. `192.168.1.65`).
2. Di folder undangan, jalankan server dengan alamat itu:

   ```bash
   HOST=192.168.1.65 PORT=5178 bun run dev-server.js
   ```

   di Command Prompt Windows: `set HOST=192.168.1.65 && set PORT=5178 && bun run dev-server.js`
   (kalau `bun` belum terpasang, jalankan undangan seperti biasa dan buka `buat-link.html`
   langsung dari laptop).
3. Di browser HP buka `http://192.168.1.65:5178/buat-link.html`.
4. Bila halaman tidak terbuka, izinkan **bun/node** pada Windows Firewall saat muncul
   pertanyaan (jaringan **Private**), dan pastikan Wi-Fi HP bukan "jaringan tamu" yang
   memisahkan perangkat.

Selama server jalan hanya di `127.0.0.1`, alamat itu tidak akan bisa dibuka dari HP —
itu memang perilaku bawaan, bukan kerusakan.

## RSVP: formulir di undangan → Google Sheets

Tamu mengisi formulir langsung di undangan (tanpa pindah ke Google Form). Jawabannya
dikirim ke Google Sheets lewat **Google Apps Script** — ini yang perlu disiapkan sekali saja.

### 1. Siapkan spreadsheet

1. Buka [sheets.new](https://sheets.new), beri nama mis. **RSVP D. Five & Risma**.
2. Menu **Extensions → Apps Script**.
3. Hapus isi `Code.gs` yang ada, lalu tempel seluruh isi file `apps-script/Code.gs`
   dari folder undangan ini. Simpan (Ctrl+S).
4. Di `Code.gs`, fungsi `doGet` bisa dijalankan sekali (**Run → pilih `doGet` → Run**) untuk
   memastikan sheet `RSVP` dan judul kolomnya dibuat. Izinkan akses saat diminta.

### 2. Deploy sebagai Web App

1. **Deploy → New deployment** → ikon gerigi → **Web app**.
2. **Execute as**: *Me*. **Who has access**: *Anyone*.
3. **Deploy**, lalu salin **Web app URL** (berakhiran `/exec`).
4. Tempel di `assets/konten.js`:

```js
rsvp: {
  scriptUrl: 'https://script.google.com/macros/s/AKfycb.../exec',
  ...
},
```

Setelah diisi, tombol **Kirim Konfirmasi** menyimpan jawaban ke sheet `RSVP`:
Waktu, Nama, Kehadiran, Jumlah tamu, Ucapan, dan nama tamu dari link `?to=`.

### Setelah hari-H lewat

Angka countdown otomatis diganti kalimat penutup (`countdown.selesai` di `konten.js`,
bawaan *"Hari bahagia telah tiba."*), jadi tidak ada deretan `00` yang membingungkan.

### Menampilkan ucapan di undangan

Di bawah formulir ada bagian **Ucapan & Doa** yang berisi 30 ucapan terbaru langsung dari
sheet `RSVP`. Datanya diambil lewat `doGet` yang sama dengan alamat:

```
https://script.google.com/macros/s/AKfycb.../exec?aksi=ucapan
```

Balasannya hanya **nama dan ucapan**; jumlah tamu dan nama tamu dari link `?to=` tidak ikut
dikirim. Ucapan yang kolomnya kosong dilewati.

- Bagian ini butuh `Code.gs` versi terbaru yang sudah di-deploy (lihat catatan *New version* di bawah).
- Kalau endpoint belum mendukung `aksi=ucapan`, bagian ini otomatis tidak muncul — undangan tetap normal.
- Ucapan yang baru dikirim baru terlihat setelah halaman dimuat ulang.

Untuk memeriksa dari terminal: `curl -sSL "<url>/exec?aksi=ucapan"` harus membalas
`{"ok":true,"ucapan":[...]}`.

### Kalau `scriptUrl` belum diisi atau gagal

Undangan tidak menampilkan error teknis: pesan singkat muncul, lalu tautan
**Kirim konfirmasi lewat WhatsApp** ditampilkan sebagai jalan alternatif ke nomor di
`whatsapp`. Jadi RSVP tetap bisa dipakai sebelum Apps Script disiapkan.

> Setiap kali `Code.gs` diubah, lakukan **Deploy → Manage deployments → Edit → Version: New version**,
> supaya URL `/exec` yang sama memakai kode terbaru.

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
