const C='testy-v5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('testy-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// najpierw internet, a bez niego (lub po 4 s) zapisana kopia
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{
const c=await caches.open(C),old=await c.match(e.request,{ignoreSearch:true}),ctl=new AbortController(),t=old&&setTimeout(()=>ctl.abort(),4000);
try{const r=await fetch(e.request.url,{cache:'no-cache',signal:ctl.signal});if(!r.ok)return old||r;const b=await r.blob();clearTimeout(t);const n=new Response(b,{status:r.status,headers:r.headers});e.waitUntil(c.put(e.request,n.clone()));return n}
catch(x){if(old)return old;throw x}})())});
