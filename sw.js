/* Service worker: app offline beschikbaar maken en kaarttegels bewaren. */
const APP = 'lichtscan-app-v1', TILES = 'lichtscan-tiles-v1';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/db.js', 'js/geo.js', 'js/sketch.js', 'js/export.js', 'js/app.js', 'manifest.webmanifest',
  'vendor/leaflet.js', 'vendor/leaflet.css', 'vendor/jspdf.umd.min.js', 'vendor/jszip.min.js', 'vendor/xlsx.mini.min.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js',
  'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== APP && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname === 'service.pdok.nl') {
    // kaarttegels: eerst uit de opslag, anders van internet en dan bewaren
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(e.request.url);
      if (hit && !(e.request.mode === 'cors' && hit.type === 'opaque')) return hit;
      try { const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request.url, r.clone()); return r; }
      catch (err) { if (hit) return hit; throw err; }
    }));
    return;
  }
  if (u.origin === location.origin) {
    // app bestanden: eerst internet (voor updates), anders uit de opslag
    e.respondWith(fetch(e.request).then(r => { if (r.ok) caches.open(APP).then(c => c.put(e.request, r.clone())); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  }
});
