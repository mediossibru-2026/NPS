/* Service Worker mínimo - Grupo SIBRÜ Encuesta */
const CACHE = 'sibru-encuesta-v1';
const ASSETS = [
  './',
  './encuesta.html',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Estrategia: red-first con fallback a caché (el envío de datos SIEMPRE va a la red)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Nunca cachear el POST/GET al Apps Script (guardado y dashboard)
  if (url.hostname.includes('script.google')) return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match('./encuesta.html'))
    );
    return;
  }
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
