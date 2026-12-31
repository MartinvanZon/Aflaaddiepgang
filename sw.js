// Zorgt dat de app ook zonder internet opent. Altijd eerst het netwerk, de kopie is alleen reserve.
const KOPIE = "aflaad-1", BESTANDEN = ["./", "regels.json", "manifest.webmanifest", "icoon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(KOPIE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KOPIE && x.startsWith("aflaad-")).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("voorspelling.json")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(KOPIE).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
