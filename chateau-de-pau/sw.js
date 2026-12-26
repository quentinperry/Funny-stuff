// Réseau d'abord (avec revalidation, donc sans version périmée), copie locale si le réseau tarde ou manque.
const COQUILLE = "chateau-de-pau-v4", AUDIO = "chateau-de-pau-audio", PATIENCE = 2500;
const FICHIERS = ["./", "style.css", "data.js", "app.js", "manifest.webmanifest", "icones/icone-180.png", "icones/icone-512.png",
  "polices/alegreya-sans-latin-400-normal.woff2", "polices/alegreya-sans-latin-500-normal.woff2", "polices/alegreya-sans-latin-700-normal.woff2", "polices/grenze-gotisch-latin-600-normal.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(COQUILLE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "no-cache" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("chateau-de-pau-") && n !== COQUILLE && n !== AUDIO).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// Safari ne lit un son que si l'on répond à ses demandes partielles (en-tête Range).
async function tranche(rep, range) {
  const m = /bytes=(\d*)-(\d*)/.exec(range || "");
  if (!m || rep.status !== 200) return rep;
  const o = await rep.arrayBuffer(), t = o.byteLength;
  const debut = m[1] ? +m[1] : Math.max(0, t - +m[2]), fin = m[1] && m[2] ? Math.min(+m[2], t - 1) : t - 1;
  if (debut >= t) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${t}` } });
  return new Response(o.slice(debut, fin + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Length": fin - debut + 1, "Content-Range": `bytes ${debut}-${fin}/${t}` } });
}
async function servir(e, url) {
  const c = await caches.open(url.pathname.endsWith(".mp3") ? AUDIO : COQUILLE), cle = url.origin + url.pathname;
  const copie = await c.match(cle);
  const reseau = fetch(url.href, { cache: "no-cache" }).then(async r => { if (r.status === 200) await c.put(cle, r.clone()); return r; });
  e.waitUntil(reseau.catch(() => {}));
  if (!copie) return reseau;
  return Promise.race([reseau.then(r => r.ok ? r : copie).catch(() => copie), new Promise(f => setTimeout(f, PATIENCE, copie))]);
}
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(servir(e, url).then(r => tranche(r, e.request.headers.get("range"))).catch(() => Response.error()));
});
