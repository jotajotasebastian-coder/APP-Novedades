const CACHE_NAME = 'ptc-cd-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './css/styles.css',
  './js/data.js',
  './js/storage.js',
  './js/app.js'
];

// Instalar service worker y guardar en caché los archivos estáticos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Iniciando caché de aplicación');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// Activar y limpiar cachés antiguos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(cacheName => {
          return cacheName !== CACHE_NAME;
        }).map(cacheName => {
          return caches.delete(cacheName);
        })
      );
    })
  );
  self.clients.claim();
});

// Interceptar peticiones y servir desde caché si es posible
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // En caché, lo devolvemos
        if (response) {
          return response;
        }
        // No está en caché, lo pedimos a la red
        return fetch(event.request);
      })
  );
});
