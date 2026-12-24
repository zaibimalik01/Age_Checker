const CACHE='age-checker-v27';
const CORE=['./','./index.html','./style.css','./script.js','./manifest.json'];
const ICONS=['./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
// Core files are cached one by one: cache.addAll() is atomic, so one slow or
// failed file (the old code included 1MB+ icons) rejected the whole install
// and left the installed app with no offline cache at all.
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(CORE.map(async u=>{
      const res=await fetch(u,{cache:'reload'});
      if(!res.ok) throw new Error('precache '+u+' '+res.status);
      await c.put(u,res);
    }));
    // Icons are best-effort only; they must never block offline use.
    await Promise.allSettled(ICONS.map(u=>c.add(u)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('age-checker-')&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(req,{ignoreSearch:true});
    if(cached){
      // Refresh in the background so the next open gets the newest version.
      e.waitUntil(fetch(req).then(res=>{ if(res.ok) return cache.put(req,res); }).catch(()=>{}));
      return cached;
    }
    try{
      const res=await fetch(req);
      if(res.ok) e.waitUntil(cache.put(req,res.clone()));
      return res;
    }catch(err){
      if(req.mode==='navigate'){
        const shell=await cache.match('./index.html')||await cache.match('./');
        if(shell) return shell;
      }
      throw err;
    }
  })());
});
