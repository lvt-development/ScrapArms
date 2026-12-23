const C = 'scrap-arms-0.8.1', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('scrap-arms-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
/* newest version when online, saved copy when offline */
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; e.respondWith(fetch(r).then(a => { if (a.ok) { const b = a.clone(); caches.open(C).then(c => c.put(r, b)); } return a; }).catch(() => caches.match(r, { ignoreSearch: true }).then(a => a || (r.mode === 'navigate' ? caches.match('./') : Response.error())))); });
