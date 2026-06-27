const CACHE_NAME = 'mister-dolar-etiquetas-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Retorna la versión en caché si existe, sino la busca en red
                return response || fetch(event.request);
            })
    );
});