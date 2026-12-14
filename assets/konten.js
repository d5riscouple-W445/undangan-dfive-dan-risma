/* =============================================================
   DATA UNDANGAN — D. Five & Risma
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

  /* ---------- Sapaan tamu di cover (dari link ?to=Nama) ---------- */
  // Muncul otomatis saat link dibuka dengan ?to=Nama. Contoh hasil di cover:
  //   Kepada Yth,
  //   Bapak/Ibu/Saudara/i
  //   Budi Santoso
  //   di Bandung
  // Kosongkan salah satu baris jika tidak ingin ditampilkan.
  tamu: {
    pembuka: 'Kepada Yth,',
    sapaan: 'Bapak/Ibu/Saudara/i',
    // Ganti "Tempat" dengan kota/daerah tamu, mis. 'di Bandung'.
    tempat: 'di Tempat',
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
    // Tampil menggantikan angka countdown setelah hari-H lewat.
    selesai: 'Hari bahagia telah tiba.',
  },

  /* ---------- Rangkaian acara ---------- */
  // Satu blok { ... } = satu kotak/kartu di halaman. Tambah atau kurangi blok sesuai
  // jumlah acara. Setiap baris di "jam" (dipisah \n) tampil sebagai baris baru.
  // Semua acara di sini bertempat sama, jadi alamat lengkap ditulis sekali di kartu
  // pertama; kartu berikutnya cukup nama tempatnya. "catatan" (boleh dikosongkan)
  // tampil sebagai baris kecil di bawah nama tempat, mis. nama penceramah.
  acara: [
    {
      label: 'Akad Nikah',
      jam: 'Minggu, 27 Desember 2026\n08.00 — 10.00 WIB',
      nama: 'Kediaman Mempelai Wanita',
      alamat: 'Jl. Waas, Sukasari, Kec. Pameungpeuk, Kabupaten Bandung, Jawa Barat, Indonesia',
    },
    {
      label: 'Resepsi',
      jam: 'Minggu, 27 Desember 2026\n11.00 — 17.00 WIB',
      nama: 'Kediaman Mempelai Wanita',
      alamat: '',
    },
    {
      label: 'Pengajian Umum',
      jam: 'Malam Senin\n20.00 WIB — selesai',
      nama: 'Kediaman Mempelai Wanita',
      alamat: '',
      catatan: 'Bersama KH. Jamaludin Al-Busyiri',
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
  // Selama file fotonya belum ada, tempatnya tampil sebagai kotak "Foto menyusul".
  galeri: [
    { src: 'assets/img/gallery-3.jpeg', alt: 'Cincin pernikahan di telapak tangan kedua mempelai' },
    { src: 'assets/img/gallery-2.jpeg', alt: 'Kedua mempelai di depan dekorasi bunga bertanda R & D' },
    { src: 'assets/img/gallery-4.jpeg', alt: 'Keluarga duduk bersama saat prosesi akad nikah' },
    { src: 'assets/img/gallery-5.jpeg', alt: 'Kedua mempelai berfoto dengan buket bunga' },
    { src: 'assets/img/gallery-6.jpeg', alt: 'Momen kebersamaan keluarga di hari akad' },
    { src: 'assets/img/gallery-7.jpeg', alt: 'Prosesi akad nikah di depan dekorasi bunga' },
    { src: 'assets/img/gallery-8.jpeg', alt: 'Mempelai wanita dan keluarga saat acara' },
    { src: 'assets/img/gallery-9.jpeg', alt: 'Kebersamaan keluarga besar di hari bahagia' },
  ],

  /* ---------- Musik latar ---------- */
  musik: {
    // Simpan file mp3 di folder assets/ dengan nama musik.mp3 (atau ubah nama di bawah).
    // Kosongkan ('') kalau tidak ingin ada musik — tombolnya otomatis hilang.
    src: 'assets/musik.mp3',
    volume: 0.5, // 0 - 1
  },

  /* ---------- Amplop digital / nomor rekening ---------- */
  // Isi "daftar" untuk menampilkan bagian ini. Kalau dibiarkan kosong, bagian ini
  // tidak muncul sama sekali di undangan.
  rekening: {
    judul: 'Amplop Digital',
    lead: 'Doa restu Bapak/Ibu/Saudara sudah lebih dari cukup bagi kami. Namun bila ingin memberi tanda kasih, berikut ini rekening kami.',
    daftar: [
      { bank: 'BCA', nomor: '3460925524', atasNama: 'D. Five Zulkhaidir' },
      { bank: 'Mandiri', nomor: '1310021274883', atasNama: 'Risma Raisa Evania' },
    ],
  },

  /* ---------- WhatsApp untuk RSVP ---------- */
  // Format internasional: 62 + nomor tanpa 0, tanpa +, tanpa spasi/tanda hubung.
  whatsapp: '6285817639012',

  /* ---------- RSVP ---------- */
  rsvp: {
    // URL Web App Google Apps Script. Panduan lengkapnya ada di README bagian
    // "RSVP masuk Google Sheets". Tempel hasil deploy-nya di antara tanda kutip.
    // Contoh: 'https://script.google.com/macros/s/AKfycb.../exec'
    // Selama masih kosong (''), tamu diarahkan mengirim konfirmasi lewat WhatsApp.
    scriptUrl: 'https://script.google.com/macros/s/AKfycbziPHm47L7Rimkt2AMmdAFR0QGPjGjO1rrF-QAFofSvdIdw51-r_xDHEjCjmMxXFAlj_Q/exec',
    tombol: 'Kirim Konfirmasi',
    sukses: 'Terima kasih! Konfirmasi kehadiranmu sudah kami terima.',
    gagal: 'Konfirmasi belum terkirim. Periksa koneksi lalu coba lagi.',
    wajibNama: 'Mohon isi nama terlebih dahulu.',
    sapaan: 'Halo D. Five & Risma,',
    lead: 'Kehadiran dan doa restumu sangat berarti bagi kami.',
    catatanGaleri: '',
  },

  /* ---------- Penutup ---------- */
  penutup: {
    lead: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara berkenan hadir.',
    thanks: 'Terima kasih',
    nama: 'D. Five & Risma',
  },
};
