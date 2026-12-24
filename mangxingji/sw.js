// CacheStorage is shared by every app on the origin. Legacy unscoped
// caches cannot be attributed safely, so leave them alone.
const PREFIX = 'mxj:' + new URL(self.registration.scope).pathname + ':';
const CACHE = PREFIX + 'dbfcd33f9be5';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];
const assets = new Set(FILES.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const hasQuery = !!url.search;
  url.search = '';
  url.hash = '';
  if (!assets.has(url.href)) return;

  const network = fetch(e.request);
  // Keep the worker alive through cache writes without delaying the response.
  e.waitUntil(network.then(response => {
    if (hasQuery || response.status !== 200 || response.redirected) return;
    const copy = response.clone();
    return caches.open(CACHE).then(cache => cache.put(url.href, copy));
  }).catch(() => {}));
  e.respondWith(network.catch(async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(url.href)) || Response.error();
  }));
});
