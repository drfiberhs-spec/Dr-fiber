const CACHE = 'drfiber-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './1bb4f7956e6b1465fbfcf4ab7fe8043b.png', './a6e616299fe6cb30ff6a79e594875c12.png', './6f470104ce2fc3fc1f69909606f4bab2.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u,{cache:'reload'})).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase calls go straight to the network
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
