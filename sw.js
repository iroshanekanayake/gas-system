/* Gas System service worker. To release an update, change VERSION. */
const VERSION='v17',C='gas-system-'+VERSION,SCOPE=self.registration.scope;
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);for(const u of SHELL){try{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r)}catch(x){}}await self.skipWaiting()})())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gas-system-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first (updates show at once), cache when offline. Only own files and the Firebase script files are handled; live sync traffic is left alone.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==self.location.origin&&u.hostname!=='www.gstatic.com')return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok||x.type==='opaque'){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return x}).catch(async()=>(await caches.match(r))||(await caches.match(new URL('index.html',SCOPE).href))||Response.error()))});
