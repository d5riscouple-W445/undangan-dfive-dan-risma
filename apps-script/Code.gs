/**
 * RSVP Undangan D. Five & Risma → Google Sheets
 * -------------------------------------------------
 * Tempel isi file ini ke Google Apps Script yang terhubung ke spreadsheet,
 * lalu Deploy sebagai Web App. Panduan lengkap: README.md.
 *
 * Kolom yang masuk: Waktu, Nama, Kehadiran, Jumlah tamu, Ucapan, Tamu (link ?to=)
 *
 * doGet dipakai untuk dua hal:
 *   - cek endpoint:            <url>/exec
 *   - daftar ucapan di undangan: <url>/exec?aksi=ucapan (hanya nama + ucapan)
 */

const NAMA_SHEET = 'RSVP';
const JUDUL_KOLOM = ['Waktu', 'Nama', 'Kehadiran', 'Jumlah tamu', 'Ucapan', 'Tamu (link)'];
const MAKS_UCAPAN = 30;

function doPost(e) {
  const data = (e && e.parameter) || {};

  try {
    // Tolak kiriman yang tidak berisi nama (mis. bot atau tes kosong).
    if (!String(data.nama || '').trim()) {
      return json({ ok: false, pesan: 'Nama wajib diisi.' });
    }

    const sheet = ambilSheet();
    sheet.appendRow([
      new Date(),
      String(data.nama).trim(),
      String(data.kehadiran || '').trim(),
      String(data.jumlah || '').trim(),
      String(data.ucapan || '').trim(),
      String(data.tamu || '').trim(),
    ]);

    return json({ ok: true, pesan: 'Terima kasih, konfirmasi tersimpan.' });
  } catch (err) {
    return json({ ok: false, pesan: 'Gagal menyimpan: ' + err });
  }
}

function doGet(e) {
  const parameter = (e && e.parameter) || {};

  if (String(parameter.aksi || '') === 'ucapan') {
    try {
      return json({ ok: true, ucapan: ambilUcapan(MAKS_UCAPAN) });
    } catch (err) {
      return json({ ok: false, pesan: 'Gagal membaca ucapan: ' + err, ucapan: [] });
    }
  }

  return json({ ok: true, pesan: 'Endpoint RSVP aktif.' });
}

/**
 * Ambil ucapan terbaru untuk ditampilkan di undangan.
 * Sengaja hanya mengirim nama (kolom 2) dan ucapan (kolom 5): jumlah tamu dan
 * nama tamu dari link ?to= tidak pernah keluar dari spreadsheet.
 */
function ambilUcapan(maks) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(NAMA_SHEET);
  if (!sheet || sheet.getLastRow() < 2) return [];

  // Baris pertama adalah judul kolom, jadi dilewati.
  const baris = sheet.getDataRange().getValues().slice(1);
  const hasil = [];

  // Dari bawah (paling baru) ke atas, lewati yang ucapannya kosong.
  for (let i = baris.length - 1; i >= 0 && hasil.length < maks; i--) {
    const nama = String(baris[i][1] || '').trim();
    const ucapan = String(baris[i][4] || '').trim();
    if (!nama || !ucapan) continue;
    hasil.push({ nama: nama, ucapan: ucapan });
  }

  return hasil;
}

function ambilSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(NAMA_SHEET);

  if (!sheet) {
    sheet = ss.insertSheet(NAMA_SHEET);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(JUDUL_KOLOM);
    sheet.getRange(1, 1, 1, JUDUL_KOLOM.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 190);
    sheet.setColumnWidth(5, 380);
  }

  return sheet;
}

function json(isi) {
  return ContentService
    .createTextOutput(JSON.stringify(isi))
    .setMimeType(ContentService.MimeType.JSON);
}
