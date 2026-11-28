/**
 * RSVP Undangan D. Five & Risma → Google Sheets
 * -------------------------------------------------
 * Tempel isi file ini ke Google Apps Script yang terhubung ke spreadsheet,
 * lalu Deploy sebagai Web App. Panduan lengkap: README.md.
 *
 * Kolom yang masuk: Waktu, Nama, Kehadiran, Jumlah tamu, Ucapan, Tamu (link ?to=)
 */

const NAMA_SHEET = 'RSVP';
const JUDUL_KOLOM = ['Waktu', 'Nama', 'Kehadiran', 'Jumlah tamu', 'Ucapan', 'Tamu (link)'];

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

function doGet() {
  return json({ ok: true, pesan: 'Endpoint RSVP aktif.' });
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
