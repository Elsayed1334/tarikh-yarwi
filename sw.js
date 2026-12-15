/* التاريخ يروي — service worker */
var V = 'ty-v1.0.51';
var SHELL = [
  './', './index.html', './style.css', './app.js', './mp.js', './manifest.webmanifest', './feed.xml', './podcast/index.html', './podcast/ep01.html', './podcast/ep02.html', './podcast/ep03.html', './podcast/ep04.html', './podcast/ep05.html', './podcast/ep06.html', './podcast/ep07.html', './podcast/ep08.html',
  './data/ui.js', './data/en1.js', './data/en2.js', './data/en3.js', './data/en4.js', './data/en5.js', './data/en6.js', './data/en7.js', './data/en8.js', './data/en9.js', './data/en10.js', './data/en11.js', './data/en12.js', './data/en13.js', './data/en14.js', './data/en15.js', './data/en16.js', './data/en17.js', './data/en18.js', './data/en19.js', './data/en20.js', './data/en21.js', './data/en22.js', './data/en23.js', './data/en24.js', './data/en25.js', './data/podcast.js', './data/kings.js', './data/wars.js', './data/wars2.js', './data/civs.js', './data/s1.js', './data/s2.js', './data/s3.js', './data/s4.js', './data/s5.js',
  './data/s6.js', './data/s7.js', './data/s8.js', './data/s9.js', './data/s10.js', './data/s11.js', './data/s12.js', './data/s13.js', './data/s14.js', './data/s15.js', './data/s16.js', './data/s17.js', './data/s18.js', './data/s19.js', './data/s20.js', './data/s21.js', './data/s22.js', './data/s23.js', './data/s24.js', './data/worldsub.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/logo-hero.jpg', './icons/podcast-cover.jpg',
  './fonts/cairo-400.woff2', './fonts/cairo-700.woff2', './fonts/Amiri-Bold.ttf'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; // let Firebase calls go to the network
  if (url.pathname.indexOf('/audio/') !== -1) return; // الصوت بيتحمّل من الشبكة/الملفات مباشرة، مش من الكاش (عشان مايتقفلش على نسخة قديمة)
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(req, cp); }); }
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return hit;
      });
      return hit || net;
    })
  );
});
