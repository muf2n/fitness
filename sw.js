// Offline-Speicher: zuerst Netz (damit Updates ankommen), sonst gespeicherte Fassung
const C='fitness-6',F=['./','index.html','gift.js','update.js','inter.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('fitness-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('version.json'))return;
 e.respondWith(fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}).then(a=>{if(a.ok){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||caches.match('./'))))});
