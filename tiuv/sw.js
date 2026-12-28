const P='tiuv-',V=P+'a262073cee',F=['index.html','manifest.webmanifest','doc-180.png','doc-192.png','doc-512.png','doc-512m.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const k=e.request.mode==='navigate'?'index.html':e.request;e.respondWith(caches.match(k,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
