/* TKDLingo Offline Service Worker (used when served via HTTP/HTTPS / iOS Home Screen) */
const CACHE_NAME = 'tkdlingo-web-v1';
const CORE_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/data-terms.js',
  './js/data-facts.js',
  './js/data-hyongs.js',
  './js/engine.js',
  './js/storage.js',
  './js/audio.js',
  './js/vectors.js',
  './js/avatar.js',
  './js/boardbreak.js',
  './js/fact-visuals.js',
  './js/screens-core.js',
  './js/screens-learn.js',
  './js/screens-forms-facts.js',
  './js/app.js',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/splash-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.status === 200 && (resp.type === 'basic' || resp.type === 'default')) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return resp;
      }).catch(() => cached || new Response('', { status: 503 }));
    })
  );
});
