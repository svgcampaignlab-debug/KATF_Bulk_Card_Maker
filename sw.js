// keeps the app working without internet
const V='katf-db916ecd30',FONT='katf-fonts',CORE=['./','fonts-ui.css?v=c5db471f','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-180.png'],PACKS=["fonts-ml.css?v=e1c53f51", "fonts-ar.css?v=952a9371", "fonts-en.css?v=fb778e44"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('katf-')&&k!=V&&k!=FONT)await caches.delete(k);
  const c=await caches.open(FONT),ok=new Set(PACKS.map(u=>new URL(u,registration.scope).href));for(const r of await c.keys())if(!ok.has(r.url))await c.delete(r);await clients.claim()})()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
  e.respondWith((async()=>{const font=/fonts-(ml|ar|en)\.css$/.test(u.pathname),c=await caches.open(font?FONT:V),hit=await c.match(r.mode=='navigate'?'./':r);if(hit)return hit;
    const n=await fetch(r);if(font&&n.ok)e.waitUntil(c.put(r,n.clone()).catch(()=>{}));return n})())});
