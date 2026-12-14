/* ============================================
   Undangan Pernikahan — D. Five & Risma
   Logika halaman. Isi teks diambil dari assets/konten.js
   ============================================ */

const DATA = typeof KONTEN !== 'undefined' ? KONTEN : {};

const $ = (id) => document.getElementById(id);

/* ---------- Ambil nilai dari konten.js lewat jalur, mis. "acara.0.jam" ---------- */

function ambilKonten(jalur) {
  return jalur.split('.').reduce((nilai, kunci) => (nilai == null ? undefined : nilai[kunci]), DATA);
}

function isiTeksDariKonten() {
  const escapeHtml = (teks) => String(teks).replace(/[&<>"']/g, (karakter) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[karakter]));

  document.querySelectorAll('[data-k]').forEach((el) => {
    const nilai = ambilKonten(el.dataset.k);
    if (nilai == null) return;

    // Nilai kosong berarti bagian itu memang tidak dipakai (mis. lokasi akad
    // belum diisi), jadi teks cadangan di HTML tidak boleh muncul.
    if (String(nilai).trim() === '') {
      el.textContent = '';
      el.hidden = true;
      return;
    }

    el.hidden = false;
    el.innerHTML = escapeHtml(nilai).replace(/\n/g, '<br>');
  });

  // Tombol/link disembunyikan selama link tujuannya belum diisi (mis. Google Form).
  document.querySelectorAll('[data-k-href]').forEach((el) => {
    const nilai = ambilKonten(el.dataset.kHref);
    if (nilai && String(nilai).trim() !== '') {
      el.hidden = false;
      el.setAttribute('href', nilai);
    } else {
      el.hidden = true;
    }
  });

  // Inisial monogram mengikuti huruf pertama nama mempelai.
  document.querySelectorAll('[data-monogram]').forEach((el) => {
    const nama = ambilKonten(el.dataset.monogram);
    if (nama) el.textContent = String(nama).trim().charAt(0).toUpperCase();
  });

  const pria = ambilKonten('cover.panggilanPria');
  const wanita = ambilKonten('cover.panggilanWanita');
  const tanggal = ambilKonten('cover.tanggal');
  if (pria && wanita) document.title = `${pria} & ${wanita}${tanggal ? ' — ' + tanggal : ''}`;
}

const CONFIG = {
  // Tanggal akad (zona waktu WIB / +07:00)
  weddingDate: ambilKonten('countdown.target') || '2026-12-27T08:00:00+07:00',
  // Nomor WhatsApp penerima RSVP, format internasional tanpa "+" dan tanpa spasi
  whatsappNumber: ambilKonten('whatsapp') || '6281234567890',
};

/* ---------- Bantuan umum ---------- */

function teksNilai(nilai) {
  return String(nilai == null ? '' : nilai).trim();
}

/* ---------- Kartu acara (akad/resepsi) ---------- */
// Kartu dibuat dari daftar "acara" di konten.js. Acara yang tempatnya masih kosong
// (mis. akad yang belum dipakai) dilewati, jadi tidak ada kartu setengah jadi.

function renderAcara() {
  const list = $('acaraList');
  if (!list) return;

  const semua = Array.isArray(ambilKonten('acara')) ? ambilKonten('acara') : [];
  const tampil = semua.filter((acara) => acara && (teksNilai(acara.nama) || teksNilai(acara.alamat)));

  const buat = (tag, kelas, isi) => {
    const el = document.createElement(tag);
    el.className = kelas;
    el.textContent = isi;
    return el;
  };

  list.innerHTML = '';
  tampil.forEach((acara) => {
    const kartu = document.createElement('article');
    kartu.className = 'reveal event';

    if (teksNilai(acara.label)) kartu.append(buat('p', 'event__label', teksNilai(acara.label)));
    if (teksNilai(acara.jam)) kartu.append(buat('p', 'event__time', teksNilai(acara.jam)));
    if (teksNilai(acara.nama)) kartu.append(buat('h3', 'event__venue', teksNilai(acara.nama)));
    if (teksNilai(acara.alamat)) kartu.append(buat('p', 'event__address', teksNilai(acara.alamat)));
    if (teksNilai(acara.catatan)) kartu.append(buat('p', 'event__note', teksNilai(acara.catatan)));

    list.append(kartu);
  });

  // Kalau semua acara memakai tempat yang sama, alamat cukup ditulis sekali di kartu
  // pertama. Beri satu catatan supaya tamu tidak bingung kenapa kartu lain tanpa alamat.
  const namaTempat = tampil.map((acara) => teksNilai(acara.nama));
  const tempatSama = namaTempat.length > 1 && namaTempat.every((nama) => nama === namaTempat[0]);
  const adaAlamat = tampil.some((acara) => teksNilai(acara.alamat));

  if (tempatSama && adaAlamat) {
    const catatan = buat('p', 'hint', 'Alamat lengkap ada di kartu pertama; semua acara bertempat di lokasi yang sama.');
    catatan.style.marginTop = '1.1rem';
    list.append(catatan);
  }

  // Tombol Maps tetap ditampilkan walau semua kartu acara kosong.
  const section = document.querySelector('.section--events');
  const adaMaps = Boolean(teksNilai(ambilKonten('maps.link')));
  if (section) section.hidden = tampil.length === 0 && !adaMaps;
}

/* ---------- Galeri ---------- */

function renderGaleri() {
  const list = $('galeriList');
  if (!list) return;

  const semua = Array.isArray(ambilKonten('galeri')) ? ambilKonten('galeri') : [];
  const tampil = semua.filter((foto) => foto && teksNilai(foto.src));

  list.innerHTML = '';
  tampil.forEach((foto) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery__item';

    const img = document.createElement('img');
    img.src = teksNilai(foto.src);
    img.alt = teksNilai(foto.alt);
    img.loading = 'lazy';

    // Foto yang filenya belum ada (mis. "menyusul") tetap menyisakan tempat yang
    // rapi, dan otomatis berganti jadi foto begitu filenya ditaruh di assets/img/.
    img.addEventListener('error', () => {
      img.remove();
      figure.classList.add('is-empty');
      const kosong = document.createElement('span');
      kosong.className = 'gallery__empty';
      kosong.textContent = 'Foto menyusul';
      figure.append(kosong);
    });

    figure.append(img);
    list.append(figure);
  });

  const section = document.querySelector('.section--gallery');
  if (section && tampil.length === 0) section.hidden = true;
}

/* ---------- Amplop digital / nomor rekening ---------- */

function salinTeks(teks, tombol) {
  const label = tombol.textContent;

  const beriTanda = (berhasil) => {
    tombol.textContent = berhasil ? 'Tersalin' : 'Salin manual';
    window.setTimeout(() => { tombol.textContent = label; }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks).then(() => beriTanda(true)).catch(() => salinCadangan(teks, beriTanda));
    return;
  }

  salinCadangan(teks, beriTanda);
}

// Cara lama untuk browser/HP yang tidak mengizinkan clipboard API (mis. bukan https).
function salinCadangan(teks, selesai) {
  const area = document.createElement('textarea');
  area.value = teks;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-1000px';
  document.body.append(area);
  area.select();

  let berhasil = false;
  try { berhasil = document.execCommand('copy'); } catch (e) { berhasil = false; }

  area.remove();
  selesai(berhasil);
}

function renderRekening() {
  const list = $('giftList');
  const section = $('giftSection');
  if (!list || !section) return;

  const semua = Array.isArray(ambilKonten('rekening.daftar')) ? ambilKonten('rekening.daftar') : [];
  const tampil = semua.filter((rek) => rek && teksNilai(rek.nomor));

  const buat = (tag, kelas, isi) => {
    const el = document.createElement(tag);
    el.className = kelas;
    el.textContent = isi;
    return el;
  };

  list.innerHTML = '';
  tampil.forEach((rek) => {
    const kartu = document.createElement('article');
    kartu.className = 'reveal gift';

    kartu.append(buat('p', 'gift__bank', teksNilai(rek.bank) || 'Rekening'));
    kartu.append(buat('p', 'gift__number', teksNilai(rek.nomor)));
    if (teksNilai(rek.atasNama)) kartu.append(buat('p', 'gift__owner', `a.n. ${teksNilai(rek.atasNama)}`));

    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'gift__copy';
    tombol.textContent = 'Salin Nomor';
    tombol.addEventListener('click', () => salinTeks(teksNilai(rek.nomor), tombol));
    kartu.append(tombol);

    list.append(kartu);
  });

  section.hidden = tampil.length === 0;
}

/* ---------- Musik latar ---------- */
// Browser HP melarang suara berbunyi sendiri sebelum ada sentuhan dari tamu,
// jadi musik baru diputar saat tombol "Buka Undangan" ditekan.

const MUSIK = { audio: null, tombol: null, siap: false };

function initMusik() {
  const audio = $('bgm');
  const tombol = $('musicBtn');
  if (!audio || !tombol) return;

  const src = teksNilai(ambilKonten('musik.src'));
  if (!src) {
    tombol.hidden = true;
    return;
  }

  MUSIK.audio = audio;
  MUSIK.tombol = tombol;
  // Dianggap siap sejak src dipasang; putarMusik() yang memicu unduhan file.
  MUSIK.siap = true;

  const volume = Number(ambilKonten('musik.volume'));
  audio.volume = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.5;
  audio.loop = true;
  // preload 'none': file musik (±4 MB) baru diunduh setelah tamu menekan
  // "Buka Undangan", jadi halaman pembuka tetap ringan di jaringan lambat.
  audio.preload = 'none';
  audio.src = src;

  audio.addEventListener('loadedmetadata', perbaruiTombolMusik);

  // Kalau file musiknya belum ada, tombol disembunyikan agar tidak jadi tombol mati.
  audio.addEventListener('error', () => {
    MUSIK.siap = false;
    tombol.hidden = true;
  });

  audio.addEventListener('play', perbaruiTombolMusik);
  audio.addEventListener('pause', perbaruiTombolMusik);

  tombol.addEventListener('click', () => {
    if (audio.paused) {
      putarMusik();
    } else {
      audio.pause();
    }
  });
}

function putarMusik() {
  if (!MUSIK.audio || !MUSIK.siap) return;
  const janji = MUSIK.audio.play();
  if (janji && typeof janji.catch === 'function') janji.catch(() => perbaruiTombolMusik());
}

function perbaruiTombolMusik() {
  if (!MUSIK.audio || !MUSIK.tombol) return;
  MUSIK.tombol.hidden = !MUSIK.siap;
  const nyala = !MUSIK.audio.paused;
  MUSIK.tombol.classList.toggle('is-off', !nyala);
  MUSIK.tombol.setAttribute('aria-label', nyala ? 'Matikan musik' : 'Nyalakan musik');
}

/* ---------- Cover ---------- */

function initCover() {
  const cover = $('cover');
  const openBtn = $('openBtn');
  const invitation = $('invitation');

  openBtn.addEventListener('click', () => {
    putarMusik();
    cover.classList.add('is-closed');
    document.body.classList.remove('is-locked');
    invitation.setAttribute('aria-hidden', 'false');
    invitation.scrollIntoView({ behavior: 'auto', block: 'start' });
    window.setTimeout(() => { cover.hidden = true; }, 700);
  });
}

/* ---------- Nama tamu dari link (?to=Nama%20Tamu) ---------- */
// Baris "Kepada Yth, / Bapak/Ibu/Saudara/i / Nama / di Tempat" di cover hanya
// muncul kalau link memuat ?to=. Tanpa itu, cover tampil seperti biasa.

function namaTamuDariLink() {
  const mentah = new URLSearchParams(window.location.search).get('to');
  return String(mentah || '').trim().slice(0, 80);
}

function initGuestName() {
  const tamu = namaTamuDariLink();
  if (!tamu) return;

  const line = $('guestLine');
  const nama = $('guestName');
  if (!line || !nama) return;

  nama.textContent = tamu;
  line.hidden = false;
}

/* ---------- Countdown ---------- */

function initCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const kotak = $('countdown');
  const selesai = $('countdownDone');
  const fields = {
    days: $('cdDays'),
    hours: $('cdHours'),
    minutes: $('cdMinutes'),
    seconds: $('cdSeconds'),
  };
  if (!fields.days) return;

  const pad = (value) => String(value).padStart(2, '0');

  function render() {
    const diff = target - Date.now();

    // Setelah hari-H lewat (atau tanggal di konten.js tidak valid), angka 00
    // diganti kalimat penutup supaya tidak terlihat seperti hitungan rusak.
    if (Number.isNaN(target) || diff <= 0) {
      Object.values(fields).forEach((el) => { el.textContent = '00'; });
      if (kotak) kotak.hidden = true;
      if (selesai) selesai.hidden = false;
      return;
    }

    if (kotak) kotak.hidden = false;
    if (selesai) selesai.hidden = true;

    fields.days.textContent = pad(Math.floor(diff / 86400000));
    fields.hours.textContent = pad(Math.floor(diff / 3600000) % 24);
    fields.minutes.textContent = pad(Math.floor(diff / 60000) % 60);
    fields.seconds.textContent = pad(Math.floor(diff / 1000) % 60);
  }

  render();
  window.setInterval(render, 1000);
}

/* ---------- Animasi saat scroll ---------- */

function initReveal() {
  const items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  items.forEach((el) => observer.observe(el));
}

/* ---------- RSVP: formulir langsung dikirim ke Google Sheets ---------- */
// Jawaban dikirim sebagai POST ke Web App Google Apps Script (lihat
// apps-script/Code.gs) yang menambahkannya sebagai baris baru di spreadsheet.
// Kalau URL-nya belum diisi atau pengiriman gagal, tamu diberi jalan lewat WhatsApp.

function initRsvp() {
  const form = $('rsvpForm');
  if (!form) return;

  const error = $('rsvpError');
  const sukses = $('rsvpSuccess');
  const tombol = $('rsvpSubmit');
  const fallback = $('rsvpFallback');
  const waLink = $('rsvpWaLink');
  const nameInput = $('rsvpName');
  const attendance = $('rsvpAttendance');
  const guests = $('rsvpGuests');
  const message = $('rsvpMessage');

  const scriptUrl = teksNilai(ambilKonten('rsvp.scriptUrl'));
  const sapaan = ambilKonten('rsvp.sapaan') || 'Halo,';
  const pesanSukses = ambilKonten('rsvp.sukses') || 'Terima kasih! Konfirmasi sudah kami terima.';
  const pesanGagal = ambilKonten('rsvp.gagal') || 'Konfirmasi belum terkirim. Coba lagi ya.';
  const pesanWajibNama = ambilKonten('rsvp.wajibNama') || 'Mohon isi nama terlebih dahulu.';
  const labelTombol = tombol ? tombol.textContent.trim() : 'Kirim Konfirmasi';

  // Nama dari link (?to=Nama) langsung mengisi kolom Nama; tamu tetap bisa mengubahnya.
  const namaLink = namaTamuDariLink();
  if (namaLink && nameInput && !nameInput.value.trim()) nameInput.value = namaLink;

  // Nama tamu dari link (?to=Nama) ikut dikirim supaya rekap di Sheets jelas.
  function namaTamu() {
    const baris = $('guestLine');
    const nama = $('guestName');
    return baris && nama && !baris.hidden ? nama.textContent.trim() : '';
  }

  function tampilkanFallbackWa() {
    if (!fallback || !waLink) return;
    const baris = [sapaan, `Saya *${nameInput.value.trim()}*.`, `Konfirmasi kehadiran: *${attendance.value}*`];
    if (attendance.value === 'Hadir') baris.push(`Jumlah tamu: ${guests.value} orang`);
    const ucapan = message.value.trim();
    if (ucapan) baris.push(`Ucapan: ${ucapan}`);
    waLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(baris.join('\n'))}`;
    fallback.hidden = false;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nama = nameInput.value.trim();
    if (!nama) {
      error.textContent = pesanWajibNama;
      error.hidden = false;
      nameInput.focus();
      return;
    }

    error.hidden = true;
    sukses.hidden = true;
    if (fallback) fallback.hidden = true;

    if (!scriptUrl) {
      error.textContent = 'Formulir belum tersambung ke Google Sheets.';
      error.hidden = false;
      tampilkanFallbackWa();
      return;
    }

    // no-cors: Google Apps Script tidak mengirim header CORS, jadi balasannya
    // tidak bisa dibaca. Permintaan tetap sampai dan baris tetap ditambahkan.
    const isi = new URLSearchParams({
      nama,
      kehadiran: attendance.value,
      jumlah: attendance.value === 'Hadir' ? guests.value : '',
      ucapan: message.value.trim(),
      tamu: namaTamu(),
    });

    if (tombol) {
      tombol.disabled = true;
      tombol.textContent = 'Mengirim…';
    }

    try {
      await fetch(scriptUrl, { method: 'POST', mode: 'no-cors', body: isi });
      sukses.textContent = pesanSukses;
      sukses.hidden = false;
      form.reset();
      // form.reset() mengosongkan kolom Nama; nama dari link dipasang lagi.
      if (namaLink) nameInput.value = namaLink;
      if (tombol) {
        tombol.textContent = 'Terkirim';
        // Tombol aktif lagi setelah beberapa detik: tamu kadang perlu mengirim
        // ulang, mis. setelah salah memilih kehadiran.
        window.setTimeout(() => {
          tombol.disabled = false;
          tombol.textContent = labelTombol;
        }, 4000);
      }
    } catch (err) {
      error.textContent = pesanGagal;
      error.hidden = false;
      tampilkanFallbackWa();
      if (tombol) {
        tombol.disabled = false;
        tombol.textContent = labelTombol;
      }
    }
  });
}

/* ---------- Daftar ucapan dari sheet RSVP ---------- */
// Diambil lewat doGet Apps Script dengan ?aksi=ucapan. Balasannya hanya nama dan
// ucapan (tanpa jumlah tamu), jadi aman ditampilkan di halaman publik.
// Kalau endpoint-nya masih versi lama atau sedang mati, bagian ini tidak muncul.

function initUcapan() {
  const box = $('ucapanBox');
  const list = $('ucapanList');
  if (!box || !list) return;

  const scriptUrl = teksNilai(ambilKonten('rsvp.scriptUrl'));
  if (!scriptUrl) return;

  const alamat = `${scriptUrl}${scriptUrl.includes('?') ? '&' : '?'}aksi=ucapan`;

  fetch(alamat, { method: 'GET', redirect: 'follow' })
    .then((respons) => respons.json())
    .then((hasil) => {
      const daftar = Array.isArray(hasil && hasil.ucapan) ? hasil.ucapan : [];
      const tampil = daftar.filter((item) => item && teksNilai(item.ucapan));
      if (tampil.length === 0) return;

      list.innerHTML = '';
      tampil.forEach((item) => {
        const baris = document.createElement('li');
        baris.className = 'ucapan__item';

        const nama = document.createElement('p');
        nama.className = 'ucapan__name';
        nama.textContent = teksNilai(item.nama) || 'Tamu';

        const teks = document.createElement('p');
        teks.className = 'ucapan__text';
        teks.textContent = teksNilai(item.ucapan);

        baris.append(nama, teks);
        list.append(baris);
      });

      box.hidden = false;
    })
    .catch(() => {
      // Diam saja: tanpa daftar ucapan undangan tetap berjalan normal.
    });
}

renderAcara();
renderGaleri();
renderRekening();
isiTeksDariKonten();
initMusik();
initCover();
initGuestName();
initCountdown();
initReveal();
initRsvp();
initUcapan();
