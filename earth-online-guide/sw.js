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
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  if (req.mode === 'navigate') {
    // A navigation to an audio file or another document must not replace the reader.
    if (url.pathname !== SCOPE && url.pathname !== SCOPE + 'index.html') return;
    const network = fetch(req);
    e.waitUntil(network.then(res => {
      if (url.search || res.status !== 200 || res.redirected ||
          !/^text\/html(?:;|$)/i.test(res.headers.get('content-type') || '')) return;
      const copy = res.clone();
      return caches.open(PAGE).then(c => c.put('./', copy));
    }).catch(() => {}));
    e.respondWith(network.catch(() => caches.open(PAGE).then(c => c.match('./'))));
    return;
  }
  if (url.pathname.startsWith(SCOPE + 'audio/') && url.pathname.endsWith('.mp3') && !url.search) {
    const result = audio(req, url);
    e.respondWith(result.then(({ response }) => response));
    e.waitUntil(result.then(({ saved }) => saved).catch(() => {}));
  }
});

// Media elements ask for byte ranges, and Safari only plays a range answered with 206. The cache keeps whole files
// (a 206 can't be cached), so a hit is sliced here; a miss goes to the network as asked while the whole file is
// fetched once in the background and kept.
const pending = new Map();

async function audio(req, url) {
  const key = url.origin + url.pathname;
  const cache = await caches.open(AUDIO);
  const hit = await cache.match(key);
  if (!hit) {
    const response = fetch(req);
    if (!pending.has(key)) {
      // Reuse full responses. Range responses still need a separate whole file.
      const full = req.headers.has('range') ? fetch(key) : response.then(r => r.clone());
      const saved = full.then(r => {
        if (r.status === 200 && !r.redirected && /^audio\//i.test(r.headers.get('content-type') || '')) return cache.put(key, r);
      }).finally(() => pending.delete(key));
      pending.set(key, saved);
    }
    return { response, saved: pending.get(key) };
  }
  return { response: serveCached(hit, req.headers.get('range')) };
}

async function serveCached(hit, range) {
  // Ignore malformed or multipart requests instead of silently returning
  // just the first range. A full response is safe for unsupported forms.
  const m = range && /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (!m || (!m[1] && !m[2])) return hit;
  const buf = await hit.arrayBuffer();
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
