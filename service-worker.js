/* Fayllar o'zgarsa, VERSION ni ham o'zgartiring: shunda telefonlar yangilanadi. */
const VERSION = "61fc23502e";
const CACHE = "quron-" + VERSION;
const FILES = ["./","manifest.json","quran-ar.json","quran-uz.json","amiri.woff2","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("quron-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
