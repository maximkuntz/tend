// keeps tend quick and working offline. the app opens straight from the phone's own copy and
// refreshes itself in the background, so a new version appears the next time you open it.
var V = 'tend-1798348221', M = 'tend-media';
var SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
var MEDIA = /\.(mp3|m4a|wav|ogg)$/i;
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return fetch(new Request(u, { cache: 'reload' })).then(function (r) { if (r.ok) return c.put(u, r); }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && k !== M; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
var changes = 0;
function tell(m) { return self.clients.matchAll({ includeUncontrolled: true }).then(function (cs) { cs.forEach(function (c) { c.postMessage(m); }); }); }
function isPage(u) { return /\/(index\.html)?$/.test(new URL(u).pathname); }
// asks the server whether our copy is current. when nothing changed, nothing is downloaded.
// when the page itself has changed, the open app is told so pip can offer a refresh.
function revalidate(url, name) {
  return caches.open(name).then(function (c) {
    return c.match(url).then(function (hit) {
      var h = {}, et = hit && hit.headers.get('etag'), lm = hit && hit.headers.get('last-modified');
      if (et) h['If-None-Match'] = et; else if (lm) h['If-Modified-Since'] = lm;
      return fetch(url, hit && (et || lm) ? { headers: h } : { cache: 'no-cache' }).then(function (res) {
        if (res.status === 200) {
          var same = hit && isPage(url) ? Promise.all([hit.clone().text(), res.clone().text()]).then(function (t) { return t[0] === t[1]; }) : Promise.resolve(true);
          return same.then(function (eq) { return c.put(url, res.clone()).then(function () { if (!eq) { changes++; tell({ type: 'updated' }); } return res; }); });
        }
        if (res.status === 404) c.delete(url);
        return res;
      });
    });
  });
}
self.addEventListener('message', function (e) {
  if (e.data !== 'check') return;
  var src = e.source, before = changes;
  e.waitUntil(Promise.all([revalidate(new URL('./', self.registration.scope).href, V), revalidate(new URL('index.html', self.registration.scope).href, V)]).then(function () {
    if (src) src.postMessage({ type: 'checked', updated: changes > before });
  }, function () {}));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  var media = MEDIA.test(u.pathname), name = media ? M : V, url = r.url, net = revalidate(url, name);
  e.waitUntil(net.catch(function () {}));
  e.respondWith(caches.open(name).then(function (c) { return c.match(url, { ignoreSearch: !media }); }).then(function (hit) {
    if (hit) return hit;
    return net.then(function (res) { return res.status === 304 ? caches.open(name).then(function (c) { return c.match(url); }) : res; })
      .catch(function () { return media ? Response.error() : caches.match('./'); });
  }));
});
