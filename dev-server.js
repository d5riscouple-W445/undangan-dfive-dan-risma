// Server statis kecil untuk preview lokal (bukan bagian dari undangan)
const ROOT = import.meta.dir;
const PORT = Number(process.env.PORT) || 5178;
// HOST bisa diisi alamat LAN komputer (mis. 192.168.1.65) supaya halaman
// pembuat link bisa dibuka dari HP di Wi-Fi yang sama. Bawaannya hanya lokal.
const HOST = process.env.HOST || '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

Bun.serve({
  port: PORT,
  hostname: HOST,
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';

    const filePath = `${ROOT}${pathname}`;
    if (!filePath.startsWith(ROOT)) return new Response('Forbidden', { status: 403 });

    const file = Bun.file(filePath);
    if (!(await file.exists())) return new Response('Not found', { status: 404 });

    const ext = filePath.slice(filePath.lastIndexOf('.')).toLowerCase();
    return new Response(file, {
      headers: {
        'content-type': TYPES[ext] || 'application/octet-stream',
        'cache-control': 'no-store',
      },
    });
  },
});

console.log(`Undangan berjalan di http://${HOST}:${PORT}`);
if (HOST !== '127.0.0.1' && HOST !== 'localhost') {
  console.log(`Dari HP (Wi-Fi sama): http://${HOST}:${PORT}/buat-link.html`);
}
