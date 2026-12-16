const C='age-checker-v10';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['.','index.html','style.css','script.js']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
