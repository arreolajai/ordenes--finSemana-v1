const CACHE_NAME = "mantenimiento-v1";
const ASSETS = ["./", "./index.html", "./manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
// Cambia 'mantenimiento-v1' por 'mantenimiento-v2', 'mantenimiento-v3', etc.
const CACHE_NAME = "mantenimiento-v2";
