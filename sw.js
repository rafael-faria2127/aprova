/* Funciona sem internet. Só usa e só apaga caches deste app: o endereço pode ser dividido com outros. */
const P = 'jacutinga2-', C = P + '20261229d', F = ['./', 'index.html', 'manifest.json', 'icone.svg', 'icon-192.png', 'icon-512.png'];
const acha = (r, o) => caches.open(C).then(c => c.match(r, o));
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(P) && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then(x => x.put(e.request, c))) } return r }).catch(() => acha(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? acha('index.html') : Response.error())))) });
