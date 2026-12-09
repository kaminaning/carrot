const CACHE_PREFIX = 'carrot3-offline-';
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const CORE_SHELL = [
  './',
  './index.html',
  './assets/pack-status.json',
  './assets/original/manifest.json',
];

function isNetworkFirst(request, url) {
  if (request.mode === 'navigate') return true;
  const pathname = url.pathname;
  return (
    pathname === '/' ||
    pathname.endsWith('/index.html') ||
    pathname.endsWith('/sw.js') ||
    pathname.endsWith('/assets/pack-status.json') ||
    pathname.endsWith('/assets/original/manifest.json')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL).catch(() => {})),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map((k) => caches.delete(k)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirst(req, url)) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))),
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html'));
    }),
  );
});
