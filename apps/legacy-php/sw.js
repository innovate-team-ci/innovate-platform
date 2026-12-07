/* Innovate — application installable.
   Les pages PHP et l'API viennent toujours du réseau (rien de personnel n'est gardé en cache).
   Seuls les fichiers fixes sont conservés, avec une page « hors ligne ». */
var CACHE = 'innovate-static-v9-0';
var OFFLINE = 'hors-ligne.html';

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll([OFFLINE, 'assets/img/innovate-logo-128.png']); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('innovate-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf('/api/') >= 0) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(function () { return caches.match(OFFLINE); }));
    return;
  }
  // Fichiers fixes : le cache n'est utilisé que pour les adresses versionnées (?v=) ; sinon réseau d'abord.
  if (!/\.(?:css|js|png|webp|svg|woff2)$/i.test(url.pathname)) return;
  var versioned = url.searchParams.has('v') || /\.(?:woff2|webp|png)$/i.test(url.pathname);
  var fromNetwork = function () {
    return fetch(request).then(function (response) {
      if (response.ok && response.type === 'basic') { var copy = response.clone(); caches.open(CACHE).then(function (c) { c.put(request, copy); }); }
      return response;
    });
  };
  event.respondWith(versioned
    ? caches.match(request).then(function (hit) { return hit || fromNetwork(); })
    : fromNetwork().catch(function () { return caches.match(request); }));
});
