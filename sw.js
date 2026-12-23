// Service worker: keeps a copy of the app's own files so it opens with no
// connection. Your trip data is NOT here — that lives in the page's storage.
// Keep CACHE_VERSION in sync with APP_VERSION in index.html.
const CACHE_VERSION = 'v261223.003';
// The folder is part of the name, so a second trip in another folder of the
// same site keeps its own copy.
const MINE = 'trip-planner' + new URL('./', location).pathname + ' ';
const CACHE = MINE + CACHE_VERSION;
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    // 'reload': straight from the site, never a stale copy the browser is holding.
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Remove copies left by older versions (up to v261223.001 they had no folder).
const isOld = k => (k.startsWith(MINE) && k !== CACHE) || k.startsWith('trip-planner-v');
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(isOld).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// App files: use the saved copy. Anything else (the weather service): go to
// the network as normal, and let the page cope if there's no connection.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
});
