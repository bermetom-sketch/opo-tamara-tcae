const CACHE_NAME = 'tamara-tcae-v6';
const CORE_ASSETS = [
  '/opo-tamara-tcae/',
  '/opo-tamara-tcae/index.html',
  '/opo-tamara-tcae/manifest.json',
  '/opo-tamara-tcae/icon-192.png',
  '/opo-tamara-tcae/icon-512.png',
  '/opo-tamara-tcae/favicon.png',
  '/opo-tamara-tcae/images/radiactividad_amarillo_punteado.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      const oldKeys = keys.filter((k) => k !== CACHE_NAME);
      await Promise.all(oldKeys.map((k) => caches.delete(k)));
      await self.clients.claim();
      if (oldKeys.length > 0) {
        const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const client of clients) {
          try {
            await client.navigate(client.url);
          } catch {
            // Ignore navigation errors on closing tabs
          }
        }
      }
    })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation =
    request.mode === 'navigate' ||
    url.pathname === '/opo-tamara-tcae' ||
    url.pathname === '/opo-tamara-tcae/' ||
    url.pathname.endsWith('/index.html');

  // Network-first for HTML navigations so new deployments never reference stale hashed bundles
  if (isNavigation) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put('/opo-tamara-tcae/index.html', clone.clone());
              cache.put(request, clone);
            });
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((hit) => hit || caches.match('/opo-tamara-tcae/index.html'))
        )
    );
    return;
  }

  // Cache-first for Vite content-hashed assets
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // Stale-while-revalidate for icons, manifest, and other static files
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
