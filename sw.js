const CACHE_NAME = 'attachment-reflection-v13-love-theme';
const ASSETS = [
  '/attachment-style/',
  '/attachment-style/index.html',
  '/attachment-style/css/style.css',
  '/attachment-style/js/app.js',
  '/attachment-style/js/i18n.js',
  '/attachment-style/js/locales/ko.json',
  '/attachment-style/js/locales/en.json',
  '/attachment-style/js/locales/ja.json',
  '/attachment-style/js/locales/zh.json',
  '/attachment-style/js/locales/hi.json',
  '/attachment-style/js/locales/ru.json',
  '/attachment-style/js/locales/es.json',
  '/attachment-style/js/locales/pt.json',
  '/attachment-style/js/locales/id.json',
  '/attachment-style/js/locales/tr.json',
  '/attachment-style/js/locales/de.json',
  '/attachment-style/js/locales/fr.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if ((cacheName.startsWith('attachment-reflection-') || cacheName.startsWith('attachment-style-')) && cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
