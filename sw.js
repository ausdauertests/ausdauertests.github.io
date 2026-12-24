const C='oxivo-2612250017',M='ausdauer-m-lvq261213b',F=['manifest.webmanifest','icon-192-v2.png','icon-512-v2.png','apple-touch-icon-v2.png','favicon-v2.png','dmsans-latin.woff2','dmsans-latin-ext.woff2','css/a-816776b441.css','css/a-b768ecb02f.css','kr-de-885cd805.js','kr-en-9574f570.js','kr-fr-cbac037c.js','kr-nl-de-12f5b3c6.js','kr-nl-en-f1d3850f.js','kr-nl-fr-efcb4283.js','kr-pf-de-66f0c14a.js','kr-pf-en-0ce63638.js','kr-pf-fr-eec2a687.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
/*SWJS*/const HF=/\/(kr-[a-z-]*[0-9a-f]{8}\.js|css\/a-[0-9a-f]+\.css)$/;
async function putPage(c,key,x){const h=await x.clone().text(),L=[...new Set([...h.matchAll(/(?:src|href)="((?:kr-[a-z-]*[0-9a-f]{8}\.js)|(?:css\/a-[0-9a-f]+\.css))"/g)].map(m=>new URL(m[1],self.registration.scope).href))];
 await Promise.all(L.map(async u=>{if(await caches.match(u))return;const y=await fetch(u);if(y.status!==200)throw new Error(u);await c.put(u,y)}));await c.put(key,x)}
/* Seiten: nur die gerade offene Sprache vorladen (Rest beim ersten Aufruf), spart rund 1 MB beim ersten Installieren */
async function pageCache(){try{const to=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j('timeout'),ms))]);const c=await caches.open(C),L=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const w of L){const u=new URL(w.url);if(u.origin!==self.location.origin)continue;u.hash='';if(await c.match(u.href))continue;const x=await to(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}),20000);if(x.status===200)await putPage(c,u.href,x)}}catch(err){}}
const anyPage=async()=>(await caches.match('index.html'))||(await caches.match('./'))||(await caches.match('en.html'))||(await caches.match('fr.html'));
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==M).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));setTimeout(pageCache,1500)});/* Seite NICHT in waitUntil laden: solange activate wartet, haengen alle Seitenaufrufe (weisse Seite) */
const isMedia=u=>/\/media\//.test(new URL(u).pathname);
async function fromMedia(req){const c=await caches.open(M);const hit=await c.match(req.url);if(!hit)return null;const rg=req.headers.get('range');if(!rg)return hit;
 const b=await hit.blob(),m=/bytes=(\d*)-(\d*)/.exec(rg)||[],s=m[1]?+m[1]:0,e=m[2]?Math.min(+m[2],b.size-1):b.size-1;
 return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${s}-${e}/${b.size}`,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/\/wartung\.json/.test(r.url))return;
 if(isMedia(r.url)){e.respondWith(fromMedia(r).then(x=>x||fetch(r)).catch(()=>fetch(r)));return}
 const nav=r.mode==='navigate'||/\/(index\.html|en\.html|fr\.html)?$/.test(new URL(r.url).pathname);
 if(nav){let sv=Promise.resolve();const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{if(x.status===200){const cp=x.clone();sv=caches.open(C).then(c=>putPage(c,r,cp)).catch(()=>{})}return x});e.waitUntil(net.then(()=>sv,()=>{}));
  e.respondWith((async()=>{try{const x=await Promise.race([net,new Promise(res=>setTimeout(res,500,null))]);if(x)return x}catch(err){}const m=await caches.match(r);if(m)return m;try{return await net}catch(err){return (await anyPage())||Response.error()}})());return}
 if(HF.test(new URL(r.url).pathname)&&new URL(r.url).origin===self.location.origin){e.respondWith(caches.match(r.url).then(m=>m||fetch(r).then(x=>{if(x.status===200){const cp=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.url,cp)).catch(()=>{}))}return x})));return}
 e.respondWith(fetch(r).then(x=>{if(x.status===200){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return x}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?anyPage():Response.error()))))});
self.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='precache')return;const src=e.source;
 e.waitUntil((async()=>{const c=await caches.open(M);let n=0,fail=0;for(const u of d.urls){try{const abs=new URL(u,self.registration.scope).href;if(!(await c.match(abs))){const x=await fetch(abs,{cache:'reload'});if(x.status===200)await c.put(abs,x);else fail++}}catch(err){fail++}n++;src&&src.postMessage({type:'precache',n,total:d.urls.length,fail})}})())});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Oxivo',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Oxivo',{body:d.body||'',tag:d.tag||undefined,icon:'icon-192-v2.png',badge:'icon-192-v2.png',data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'/',self.location.origin).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(self.location.origin)){c.focus();c.navigate?c.navigate(u):0;return}}return clients.openWindow(u)}))});
