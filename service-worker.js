const C='age-checker-v29';
const CORE=['./', './index.html', './style.css?v=29', './script.js?v=29', './manifest.json'];
const EXTRA=['./icon-192.png', './icon-512.png', './icon-maskable-512.png'];
async function putRetry(c,u){for(let i=0;i<3;i++){try{const r=await fetch(u,{cache:'reload'});if(r&&(r.ok||r.type==='opaque')){await c.put(u,r);return true;}}catch(e){}await new Promise(r=>setTimeout(r,600*(i+1)));}return false;}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  /* Core pehle, ek ek karke retry ke saath: ek file fail ho to baqi phir bhi cache hon */
  for(const u of CORE) await putRetry(c,u);
  await Promise.allSettled(EXTRA.map(u=>putRetry(c,u)));
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  /* Purani cache sirf tab delete ho jab nayi cache mein saari core files maujood hon,
     warna purani mukammal cache offline fallback ke tor par rehne do */
  let complete=true;for(const u of CORE){if(!await c.match(u,{ignoreSearch:true}))complete=false;}
  if(complete){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('age-checker-')&&k!==C).map(k=>caches.delete(k)));}
  await self.clients.claim();})());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);
  const same=url.origin===self.location.origin;
  const fontHost=['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net','unpkg.com','cdnjs.cloudflare.com'].includes(url.hostname);
  if(!same&&!fontHost)return;
  e.respondWith((async()=>{const c=await caches.open(C);
    /* ignoreSearch: file kisi bhi ?v= number se mangi jaye, cache wali mil jaye.
       Yehi asal bug tha: lazy files purane number se mangi ja rahi theen. */
    let cached=await c.match(e.request,{ignoreSearch:true});
    if(!cached)cached=await caches.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:same?'no-cache':'default'}).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();c.put(e.request,cp).catch(()=>{});}return r;}).catch(()=>null);
    if(e.request.mode==='navigate'||/\.(html|js|css)$/.test(url.pathname)){
      if(cached){const fresh=await Promise.race([net,new Promise(r=>setTimeout(()=>r(null),4000))]);return (fresh&&fresh.ok)?fresh:cached;}
      const r=await net;if(r)return r;
    }else if(cached){net.catch(()=>{});return cached;}
    else{const r=await net;if(r)return r;}
    if(e.request.mode==='navigate')return (await caches.match('./index.html',{ignoreSearch:true}))||(await caches.match('./',{ignoreSearch:true}))||Response.error();
    return Response.error();})());});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
