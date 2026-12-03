/* AquaViva Service Worker · App shell cache with network fallback. */
const CACHE_NAME = 'aquaviva-shell-v1.3.2';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/css/styles.css',
  '/css/arcade.css',
  '/js/app.js',
  '/js/db.js',
  '/js/arcade.js',
  '/assets/icons/aquaviva.svg',
  '/assets/icons/aquaviva-192.png',
  '/assets/icons/aquaviva-512.png',
  '/assets/icons/aquaviva-maskable-512.png',
  '/assets/illustrations/water-cycle.svg',
  '/assets/illustrations/protect-river.svg',
  '/assets/illustrations/save-water.svg',
  '/docs/MANUAL-USUARIO.md',
  '/docs/MANUAL-USUARIO.pdf',
  '/PROJECT_GUIDE.md'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('aquaviva-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) {
      // Refresh cached resources in the background when a network is available.
      event.waitUntil(fetch(request).then(response => {
        if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      }).catch(() => {}));
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    } catch {
      if (request.mode === 'navigate') return (await caches.match('/index.html')) || Response.error();
      return Response.error();
    }
  })());
});
