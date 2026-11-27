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

/* ---------- Cover ---------- */

function initCover() {
  const cover = $('cover');
  const openBtn = $('openBtn');
  const invitation = $('invitation');

  openBtn.addEventListener('click', () => {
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

isiTeksDariKonten();
initCover();
initGuestName();
initCountdown();
initReveal();
initRsvp();
