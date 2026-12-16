const CACHE_NAME = "catalogue-assets-v7";

const assets = [
  "/",
  "/index.html",
  "/frontEndData.json",
  "/manifest.json",
  "/css/style.css",
  "/js/app.js",
  "/images/pokemon-background.png",
  "/images/pokemon-pokeball-logo.png",
  "/icons/icon-128x128.png",
  "/icons/icon-192x192.png",
  "/icons/icon-384x384.png",
  "/icons/icon-512x512.png",
  "/icons/desktop_screenshot.png",
  "/icons/mobile_screenshot.png",
  "/images/PIKACHU.png",
  "/images/CHARMANDER.png",
  "/images/SQUIRTLE.png",
  "/images/BULBASAUR.png",
  "/images/PIDGEOT.png",
  "/images/EEVEE.png",
  "/images/MACHOP.png",
  "/images/EKANS.png",
  "/images/SANDSHREW.png",
  "/images/ABRA.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(assets);
      await self.skipWaiting();
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name)),
        );
      })
      .then(() => self.clients.claim()),
  );
});
// FETCH EVENT
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request);
    }),
  );
});
