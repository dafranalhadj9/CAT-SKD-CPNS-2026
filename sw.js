const CACHE_NAME = "cat-skd-cpns-2026-v2026.7.0";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./soal_twk.js",
  "./soal_tiu.js",
  "./soal_tkp.js",
  "./paket2_twk.js",
  "./paket2_tiu.js",
  "./paket2_tkp.js",
  "./paket3_twk.js",
  "./paket3_tiu.js",
  "./paket3_tkp.js"
];

// Instalasi & penyimpanan cache baru
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Hapus cache versi lama secara otomatis
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Strategi Network-First (ambil versi terbaru jika online, fallback ke cache jika offline)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const resClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, resClone);
        });
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
