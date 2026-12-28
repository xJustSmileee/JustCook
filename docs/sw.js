// Holt beim Öffnen die neueste Version, ohne Internet kommt die gespeicherte
const C = 'justcook-58f503ba420e', O = 'ocr-48687a8dee8a'; // O = Texterkennung, wird erst beim ersten Foto geladen und bleibt über Updates hinweg
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'icon-180.png', 'icon-512.png', 'app.webmanifest'].map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => (n.startsWith('justcook-') && n !== C) || (n.startsWith('ocr-') && n !== O)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const netz = fetch(e.request.url, {cache: 'no-cache'}).then(r => { if (!r.ok) throw 0; const k = r.clone(); caches.open(C).then(c => c.put('./', k)); return r; });
    const alt = () => caches.match('./');
    e.respondWith(Promise.race([netz, new Promise((_, n) => setTimeout(n, 4000))]).catch(() => alt().then(r => r || netz)));
  } else if (new URL(e.request.url).pathname.includes('/ocr/')) {
    e.respondWith(caches.open(O).then(c => c.match(e.request).then(r => r || fetch(e.request, {cache: 'no-cache'}).then(a => { if (a.ok) e.waitUntil(c.put(e.request, a.clone())); return a; }))));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
