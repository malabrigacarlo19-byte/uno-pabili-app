const CACHE_NAME = 'uno-pabili-v3';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './customer.html',
  './rider.html',
  './admin.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// 1. Install Event: I-cache ang lahat ng HTML pages at icons
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('Cache addAll skipped some files:', err);
      });
    })
  );
});

// 2. Activate Event: Burahin ang lumang cache (gaya ng uno-pabili-v2)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Fetch Event: Network-First para laging live ang orders at hindi ma-cache ang Firebase
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Huwag i-intercept ang non-GET requests o Firebase/Google API calls
  if (
    event.request.method !== 'GET' ||
    url.hostname.includes('firebaseio.com') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('gstatic.com')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match('./index.html');
        });
      })
  );
});
