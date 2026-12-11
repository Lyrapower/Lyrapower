// Offline reading for 地球Online · 玩家指南.
// The page: online always the latest copy, offline the last copy that opened. The narration: each chapter you have
// listened to is kept whole, so it plays again with no network. Nothing else is cached and nothing is sent anywhere.
// The guide is published twice on the same origin (its own repo and the profile copy). Cache names carry the
// worker's scope so the two copies never read or clear each other's caches.
const SCOPE = new URL(self.registration.scope).pathname;
const PAGE = 'eog-page-v1 ' + SCOPE;
const AUDIO = 'eog-audio-v1 ' + SCOPE;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGE).then((c) => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('eog-') && k.endsWith(' ' + SCOPE) && k !== PAGE && k !== AUDIO).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(PAGE).then((c) => c.put('./', copy)); }
      return res;
    }).catch(() => caches.open(PAGE).then((c) => c.match('./'))));
    return;
  }
  if (url.pathname.endsWith('.mp3')) e.respondWith(audio(req, url));
});

// Media elements ask for byte ranges, and Safari only plays a range answered with 206. The cache keeps whole files
// (a 206 can't be cached), so a hit is sliced here; a miss goes to the network as asked while the whole file is
// fetched once in the background and kept.
async function audio(req, url) {
  const key = url.origin + url.pathname;
  const cache = await caches.open(AUDIO);
  const hit = await cache.match(key);
  if (!hit) {
    fetch(key).then((full) => { if (full.ok && full.status === 200) return cache.put(key, full); }).catch(() => {});
    return fetch(req);
  }
  const range = req.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const size = buf.byteLength;
  let start = m && m[1] !== '' ? +m[1] : 0;
  let end = m && m[2] !== '' ? +m[2] : size - 1;
  if (m && m[1] === '' && m[2] !== '') { start = Math.max(0, size - +m[2]); end = size - 1; }
  if (start >= size || end < start) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}
