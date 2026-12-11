const CACHE_NAME = 'civic-files-v5';
const PRECACHE_URLS = ['./', './index.html', './manifest.webmanifest', './favicon.ico', './icons/icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});

function scopePath() {
  return new URL(self.registration.scope).pathname;
}

async function networkFirst(request, fallbackToIndex = false) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (fallbackToIndex) {
      return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
    }
    return Response.error();
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const base = scopePath();
  if (url.origin !== self.location.origin || !url.pathname.startsWith(base)) return;

  if (event.request.mode === 'navigate' || url.pathname === base || url.pathname === `${base}index.html`) {
    event.respondWith(networkFirst(event.request, true));
    return;
  }

  if (url.pathname.startsWith(`${base}assets/`)) {
    event.respondWith(cacheFirst(event.request));
    return;
  }

  event.respondWith(networkFirst(event.request, false));
});
