// Réseau d'abord, copie locale en secours : le guide reste lisible derrière les murs épais.
const CACHE = "chateau-de-pau-v2";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "style.css", "data.js", "app.js"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("chateau-de-pau-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copie = r.clone();
    e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copie)).catch(() => {}));
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
