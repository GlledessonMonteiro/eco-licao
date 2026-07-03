
const CACHE_NAME = "ecotech-cache-v5";

const FILES_TO_CACHE = [
  "index.html",
  "style.css",
  "app.js",
  "manifest.json",
  "icons/icon-192x192.png",
  "icons/icon-512x512.png"
];


self.addEventListener("install", function (evento) {
  self.skipWaiting();

  evento.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});
self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (nomesCaches) {
      return Promise.all(
        nomesCaches.map(function (nomeCache) {
          if (nomeCache !== CACHE_NAME) {
            return caches.delete(nomeCache);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});


self.addEventListener("fetch", function (evento) {
  evento.respondWith(
    caches.match(evento.request).then(function (resposta) {
      return resposta || fetch(evento.request);
    })
  );
});
self.addEventListener("notificationclick", function (evento) {
  evento.notification.close();

  evento.waitUntil(
    clients.openWindow("index.html")
  );
});
self.addEventListener("push", function (evento) {
  const titulo = "EcoTech PWA";

  const opcoes = {
    body: "Você recebeu uma nova mensagem push.",
    icon: "icons/icon-192x192.png",
    badge: "icons/icon-192x192.png"
  };

  evento.waitUntil(
    self.registration.showNotification(titulo, opcoes)
  );
});
