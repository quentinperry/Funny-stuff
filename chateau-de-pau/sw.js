// Réseau d'abord, copie locale en secours : le guide reste lisible derrière les murs épais.
const CACHE = "chateau-de-pau-v3";
const COQUILLE = ["./", "style.css", "data.js", "app.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(COQUILLE.map(async url => {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error(`${url} : HTTP ${r.status}`);
    await c.put(url, r);
  }))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("chateau-de-pau-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => {
    if (r.status === 200) {
      const copie = r.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copie)).catch(() => {}));
    }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
