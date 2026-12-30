/* VATRA — rețea întâi, cache doar fără rețea. Tile-urile OSM nu se păstrează. Apache-2.0 — Alexio. */
'use strict';
const CACHE = 'vatra-hub-7';
const CORE = ['./', 'index.html', 'app.js', 'fedi.js', 'geo.js', 'layers.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname === 'tile.openstreetmap.org') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
