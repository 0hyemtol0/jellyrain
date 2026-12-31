// 게임을 고쳐 올릴 때는 아래 숫자를 하나 올려 주세요.
const V='jelly-2';
const FILES=['./','index.html','jua.woff2','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jelly-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 인터넷이 되면 새 화면을, 안 되면 저장해 둔 화면을 보여 줍니다.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate'){const t=new AbortController();setTimeout(()=>t.abort(),3000);
  e.respondWith(fetch(r.url,{signal:t.signal}).then(x=>{if(!x.ok)throw 0;const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',y)));return x}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
