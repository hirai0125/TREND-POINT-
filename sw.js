const C='tp-torisetsu-v2';
const F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "img/p-01.jpg", "img/p-02.jpg", "img/p-03.jpg", "img/p-04.jpg", "img/p-05.jpg", "img/p-06.jpg", "img/p-07.jpg", "img/p-08.jpg", "img/p-09.jpg", "img/p-10.jpg", "img/p-11.jpg", "img/p-12.jpg", "img/p-13.jpg", "img/p-14.jpg", "img/p-15.jpg", "img/p-16.jpg", "img/p-17.jpg", "img/p-18.jpg", "img/p-19.jpg", "img/p-20.jpg", "img/p-21.jpg", "img/p-22.jpg", "img/p-23.jpg", "img/p-24.jpg", "img/p-25.jpg", "img/p-26.jpg", "img/p-27.jpg", "img/p-28.jpg", "img/p-29.jpg", "img/p-30.jpg", "img/p-31.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
