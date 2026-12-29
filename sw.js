const WERSJA = "2d8c81a8ec";
const PLIKI = ["./","css/czcionki.css?v=2d8c81a8ec","css/podroz.css?v=2d8c81a8ec","css/ruch.css?v=2d8c81a8ec","css/style.css?v=2d8c81a8ec","js/app.js?v=2d8c81a8ec","js/budzet.js?v=2d8c81a8ec","js/dane.js?v=2d8c81a8ec","js/gdzie-jestem.js?v=2d8c81a8ec","js/lista.js?v=2d8c81a8ec","js/mapa.js?v=2d8c81a8ec","js/plan.js?v=2d8c81a8ec","js/ruch.js?v=2d8c81a8ec","js/rysunki.js?v=2d8c81a8ec","js/swieze.js?v=2d8c81a8ec","js/teraz.js?v=2d8c81a8ec","js/ustawienia.js?v=2d8c81a8ec","js/zwiedzone.js?v=2d8c81a8ec","font/bodoni-kursywa-latin-ext.woff2","font/bodoni-kursywa-latin.woff2","font/bodoni-latin-ext.woff2","font/bodoni-latin.woff2","font/figtree-latin-ext.woff2","font/figtree-latin.woff2","img/bylismy.svg","img/dachy.svg","img/duomo.svg","img/ikona-512.png","img/ikona.png","img/jedzenie/casoncelli.jpg","img/jedzenie/cassoeula.jpg","img/jedzenie/cotoletta.jpg","img/jedzenie/formai.jpg","img/jedzenie/michetta.jpg","img/jedzenie/mondeghili.jpg","img/jedzenie/osei.jpg","img/jedzenie/ossobuco.jpg","img/jedzenie/panettone.jpg","img/jedzenie/panzerotto.jpg","img/jedzenie/polenta.jpg","img/jedzenie/risotto.jpg","img/jedzenie/stracciatella.jpg","img/jedzenie/torta-donizetti.svg","img/pranie.svg","img/tramwaj.svg","img/vespa.svg","manifest.webmanifest","vendor/leaflet/leaflet.css","vendor/leaflet/leaflet.js"];
// Dwa wiersze powyżej wypełnia wersja.sh. Zapisuje całą stronę w telefonie, żeby działała bez internetu.
const SCHOWEK = "przewodnik-" + WERSJA;

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(SCHOWEK).then(s => s.addAll(PLIKI.map(p => new Request(p, { cache: "no-cache" })))));
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("przewodnik-") && k !== SCHOWEK) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const { request: r } = e, u = new URL(r.url), dom = new URL("./", self.location);
  if (r.method !== "GET" || u.origin !== dom.origin) return;
  if (r.mode === "navigate") {
    if (u.pathname !== dom.pathname && u.pathname !== dom.pathname + "index.html") return;
    e.respondWith((async () => {
      const zapas = await caches.match("./", { cacheName: SCHOWEK });
      const siec = fetch(u.href, { cache: "no-cache" }).then(o => { if (!o.ok || o.redirected) throw new Error("sieć"); return o; });
      if (!zapas) return siec;
      // Słaby zasięg: po trzech sekundach pokazujemy zapisaną stronę
      return Promise.race([siec, new Promise((_, nie) => setTimeout(nie, 3000))]).catch(() => zapas);
    })());
    return;
  }
  // Sprawdzanie wersji i przycisk „Odśwież” zawsze idą do sieci
  if (!r.destination && (r.cache === "reload" || r.cache === "no-store")) return;
  e.respondWith(caches.match(r, { cacheName: SCHOWEK }).then(o => o || fetch(r)));
});
