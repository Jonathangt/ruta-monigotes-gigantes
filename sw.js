// Guarda la web en el teléfono. Al cambiar archivos de /vendor o /img, sube el número de versión.
const V = "monigotes-v1";
const FILES = ["/", "/manifest.webmanifest", "/vendor/leaflet.js", "/vendor/leaflet.css", "/vendor/lilita.woff2", "/vendor/figtree.woff2", "/img/icono-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

// La página: primero la red (para ver cambios); si tarda más de 4 s o falla, la copia guardada.
async function page(e) {
  const c = await caches.open(V), saved = await c.match("/");
  const net = fetch(e.request).then(async r => {
    if (r.ok && !r.redirected) await c.put("/", r.clone());
    return r.ok || !saved ? r : saved;
  });
  if (!saved) return net;
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 4000, saved))]).then(r => r.clone());
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" && (u.pathname === "/" || u.pathname === "/index.html")) e.respondWith(page(e));
  else if (FILES.includes(u.pathname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
