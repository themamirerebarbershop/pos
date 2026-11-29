// Naikkan angka versi jika file cangkang diubah
const CACHE = "mamirere-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(daftar => Promise.all(daftar
      .filter(n => n.startsWith("mamirere-") && n !== CACHE)
      .map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Ambil dari internet dulu; cadangan hanya dipakai saat offline.
// Data aplikasi (Google) tidak disimpan.
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
