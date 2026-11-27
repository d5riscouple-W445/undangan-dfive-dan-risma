/* =============================================================
   DATA UNDANGAN — Raka & Nadia
   -------------------------------------------------------------
   INI SATU-SATUNYA FILE YANG PERLU DIEDIT UNTUK MENGUBAH TEKS.

   Cara pakai:
   1. Ganti teks di dalam tanda kutip ('...') saja.
   2. Jangan mengubah nama properti (bagian sebelum tanda titik dua).
   3. Simpan file (Ctrl+S), lalu refresh halaman undangan.

   Tanda \n artinya baris baru (dipakai untuk nama orang tua).
   File ini contoh — ganti dengan data asli kalau sudah siap.
   ============================================================= */

const KONTEN = {
  /* ---------- Cover / halaman pembuka ---------- */
  cover: {
    panggilanPria: 'D. Five',
    panggilanWanita: 'Risma',
    tanggal: 'Minggu, 27 Desember 2026',
    catatan: 'Mohon maaf apabila ada kesalahan penulisan nama dan gelar',
  },

  /* ---------- Kedua mempelai ---------- */
  mempelai: {
    pria: {
      nama: 'D. Five Zulkhaidir S.E.',
      // Baris pertama keterangan, lalu nama orang tua di baris kedua.
      keterangan: 'Putra ke-5 dari\nBpk. H. Ade Sukmawan S.Kom. & Ibu Hj. Neneng Nurhayati S.Pd.',
    },
    wanita: {
      nama: 'Risma Raisa Evania S.Pd.',
      keterangan: 'Putri ke-2 dari\nBpk. H. Rohidin & Ibu Hj. Rosita',
    },
  },

  /* ---------- Kutipan pembuka ---------- */
  quote: {
    teks: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu dapat ketenangan hati dan menjadikan kasih sayang di antara kamu.',
    sumber: 'QS. Ar-Rum: 21',
  },

  /* ---------- Countdown ---------- */
  countdown: {
    // Format: TAHUN-BULAN-TANGGALTHH:MM:SS+07:00 (WIB). Jam 08.00 = mulai akad.
    target: '2026-12-27T08:00:00+07:00',
    tanggal: 'Minggu, 27 Desember 2026 · Bandung',
  },

  /* ---------- Rangkaian acara (boleh 1 atau 2 kartu) ---------- */
  acara: [
    {
      label: 'Akad Nikah',
      jam: '08.00 — 10.00 WIB',
      nama: '',
      alamat: '',
    },
    {
      label: 'Resepsi',
      jam: '11.00 — 17.00 WIB',
      nama: 'Kediaman Mempelai Wanita',
      alamat: 'Jl. Waas, Sukasari, Kec. Pameungpeuk, Kabupaten Bandung, Jawa Barat, Indonesia',
    },
  ],

  /* ---------- Lokasi ---------- */
  maps: {
    // Buka Google Maps > cari lokasi > Bagikan > Salin link, tempel di bawah.
    link: 'https://maps.app.goo.gl/d3hyLDTUevf6x74m9',
    label: 'Buka Lokasi di Google Maps',
    catatan: '',
  },

  /* ---------- Galeri (jumlah foto bebas) ---------- */
  // Foto pertama tampil besar, sisanya mengisi dua kolom di bawahnya.
  // Untuk menambah foto: simpan filenya di assets/img/, lalu tambah satu baris { src, alt }.
  galeri: [
    { src: 'assets/img/gallery-1.jpeg', alt: 'Kedua mempelai berfoto di studio dengan latar biru' },
    { src: 'assets/img/gallery-2.jpeg', alt: 'Kedua mempelai di depan dekorasi bunga bertanda R & D' },
    { src: 'assets/img/gallery-3.jpeg', alt: 'Cincin pernikahan di telapak tangan kedua mempelai' },
  ],

  /* ---------- Musik latar ---------- */
  musik: {
    // Simpan file mp3 di folder assets/ dengan nama musik.mp3 (atau ubah nama di bawah).
    // Kosongkan ('') kalau tidak ingin ada musik — tombolnya otomatis hilang.
    src: 'assets/musik.mp3',
    volume: 0.55, // 0 - 1
  },

  /* ---------- Amplop digital / nomor rekening ---------- */
  // Isi "daftar" untuk menampilkan bagian ini. Kalau dibiarkan kosong, bagian ini
  // tidak muncul sama sekali di undangan.
  rekening: {
    judul: 'Amplop Digital',
    lead: 'Doa restu Bapak/Ibu/Saudara sudah lebih dari cukup bagi kami. Namun bila ingin memberi tanda kasih, berikut ini rekening kami.',
    daftar: [
      // { bank: 'BCA', nomor: '1234567890', atasNama: 'D. Five Zulkhaidir' },
      // { bank: 'Mandiri', nomor: '0987654321', atasNama: 'Risma Raisa Evania' },
    ],
  },

  /* ---------- WhatsApp untuk RSVP ---------- */
  // Format internasional: 62 + nomor tanpa 0, tanpa +, tanpa spasi/tanda hubung.
  whatsapp: '6285817639012',

  /* ---------- RSVP ---------- */
  rsvp: {
    // Link Google Form untuk RSVP. Selama masih kosong (''), tombolnya disembunyikan.
    // Contoh: 'https://forms.gle/xxxxxxxxxxxxxxxx'
    formUrl: 'https://forms.gle/pDuJboAJpWSBTzDNA',
    formLabel: 'Isi Formulir RSVP',
    atauWa: 'atau kirim langsung lewat WhatsApp',
    sapaan: 'Halo D. Five & Risma,',
    lead: 'Kehadiran dan doa restumu sangat berarti bagi kami.',
    catatanGaleri: 'Foto akan diperbarui menjelang hari acara.',
  },

  /* ---------- Penutup ---------- */
  penutup: {
    lead: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara berkenan hadir.',
    thanks: 'Terima kasih',
    nama: 'D. Five & Risma',
  },
};
