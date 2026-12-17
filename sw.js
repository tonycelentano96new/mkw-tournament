/* Service worker – Mario Kart World Torneo
 * - Precache di app, font e immagini (lette da database.js) per l'uso offline.
 * - Pagina e database.js: prima la rete (così gli aggiornamenti arrivano da soli),
 *   cache come ripiego offline.
 * - Tutto il resto: prima la cache.
 * Cambia CACHE_VERSION se vuoi forzare la pulizia della cache.
 */
const CACHE_VERSION = "v1";
const CACHE_NAME = `mkw-torneo-${CACHE_VERSION}`;

const CORE_FILES = [
  "./",
  "index.html",
  "database.js",
  "manifest.webmanifest",
  "css/tailwind.css",
  "css/fonts.css",
  "fonts/russo-one-latin-400-normal.woff2",
  "fonts/chakra-petch-latin-600-normal.woff2",
  "fonts/chakra-petch-latin-700-normal.woff2",
  "fonts/chakra-petch-latin-700-italic.woff2",
  "fonts/inter-latin-400-normal.woff2",
  "fonts/inter-latin-600-normal.woff2",
  "fonts/inter-latin-700-normal.woff2",
  "fonts/inter-latin-800-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

// Legge database.js e ricava tutti i percorsi delle immagini (img: "assets/xxx.png")
async function getAssetList() {
  try {
    const res = await fetch("database.js", { cache: "no-store" });
    const text = await res.text();
    const found = new Set();
    for (const m of text.matchAll(/img:\s*["']([^"']+)["']/g)) found.add(m[1]);
    return [...found];
  } catch (err) {
    return [];
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // I file di base sono obbligatori; le immagini sono "best effort" (una mancante non blocca l'installazione)
    await cache.addAll(CORE_FILES.map((u) => new Request(u, { cache: "reload" })));
    const assets = await getAssetList();
    await Promise.all(assets.map((u) => cache.add(new Request(u, { cache: "reload" })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("mkw-torneo-") && k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const networkFirst =
    req.mode === "navigate" ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/database.js");

  if (networkFirst) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(req, { cache: "no-cache" });
        if (fresh && fresh.ok) cache.put(req.mode === "navigate" ? "index.html" : req, fresh.clone());
        return fresh;
      } catch (err) {
        const cached = (await cache.match(req, { ignoreSearch: true })) ||
                       (req.mode === "navigate" ? await cache.match("index.html") : null);
        if (cached) return cached;
        throw err;
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});
