/* ============================================
   Undangan Pernikahan — Raka & Nadia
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
  weddingDate: ambilKonten('countdown.target') || '2026-12-12T08:00:00+07:00',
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

    list.append(kartu);
  });

  const judul = $('acaraJudul');
  if (judul) judul.textContent = tampil.map((acara) => teksNilai(acara.label)).filter(Boolean).join(' & ');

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

  const volume = Number(ambilKonten('musik.volume'));
  audio.volume = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.55;
  audio.loop = true;
  audio.preload = 'auto';
  audio.src = src;

  audio.addEventListener('canplay', () => {
    MUSIK.siap = true;
    perbaruiTombolMusik();
  });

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

function initGuestName() {
  const guest = new URLSearchParams(window.location.search).get('to');
  if (!guest) return;

  const line = $('guestLine');
  $('guestName').textContent = guest;
  line.hidden = false;
}

/* ---------- Countdown ---------- */

function initCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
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

    if (Number.isNaN(target) || diff <= 0) {
      Object.values(fields).forEach((el) => { el.textContent = '00'; });
      return;
    }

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

/* ---------- RSVP lewat WhatsApp ---------- */

function initRsvp() {
  const form = $('rsvpForm');

  // Tanpa link Google Form, tombol formulir dan kata "atau" disembunyikan
  // supaya bagian RSVP tidak menampilkan pilihan yang kosong.
  const hasFormUrl = Boolean(String(ambilKonten('rsvp.formUrl') || '').trim());
  const formLink = document.querySelector('.rsvp__form-link');
  const atau = document.querySelector('.rsvp__atau');
  if (formLink) formLink.hidden = !hasFormUrl;
  if (atau) atau.hidden = !hasFormUrl;

  if (!form) return;

  const error = $('rsvpError');
  const nameInput = $('rsvpName');
  const attendance = $('rsvpAttendance');
  const guests = $('rsvpGuests');
  const message = $('rsvpMessage');
  const sapaan = ambilKonten('rsvp.sapaan') || 'Halo,';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    if (!name) {
      error.hidden = false;
      nameInput.focus();
      return;
    }
    error.hidden = true;

    const lines = [
      sapaan,
      `Saya *${name}*.`,
      `Konfirmasi kehadiran: *${attendance.value}*`,
    ];

    if (attendance.value === 'Hadir') {
      lines.push(`Jumlah tamu: ${guests.value} orang`);
    }

    const note = message.value.trim();
    if (note) lines.push(`Ucapan: ${note}`);

    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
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
