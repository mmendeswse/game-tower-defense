// M Games: keeps every game on the device so it opens without internet.
// Pages are fetched fresh when online (so updates arrive on reload) and come from the device when offline.
const V='m-games-1';
const FILES=['./','index.html','manifest.webmanifest','favicon-16.png','favicon-32.png','favicon-64.png','logo-180.png','logo-192.png','logo-512.png','logo-maskable-512.png','m64.png',
  'fonts/fonts.css','fonts/pixelify-sans-latin-89e50a.woff2','fonts/pixelify-sans-latin-ext-aad950.woff2','fonts/press-start-2p-latin-0961ba.woff2','fonts/press-start-2p-latin-ext-9a3cc1.woff2',
  'torres/','torres/index.html','torres/manifest.webmanifest','torres/favicon-32.png','torres/favicon-64.png','torres/favicon-192.png','torres/icon-180.png','torres/icon-192.png','torres/icon-512.png','torres/icon-maskable-512.png',
  'kart/','kart/index.html','kart/manifest.webmanifest','kart/icon-64.png','kart/icon-180.png','kart/icon-192.png','kart/icon-512.png','kart/icon-maskable-512.png'];
const BASE=new URL('./',self.location).href;
const key=u=>{const x=new URL(u);x.search='';x.hash='';return x.href};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(BASE+f,{cache:'reload'})).then(r=>{if(r.ok)return c.put(key(BASE+f),r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('m-games-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fresh(req,ms){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);fetch(req).then(r=>{clearTimeout(t);ok(r)},e=>{clearTimeout(t);no(e)})})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!req.url.startsWith(BASE))return;
  const k=key(req.url),page=req.mode==='navigate'||k.endsWith('/')||k.endsWith('.html');
  if(page){
    // ?swoff=1 acts as if the network were down, to check that a page opens from the saved copy
    if(new URL(req.url).searchParams.has('swoff')){e.respondWith(caches.open(V).then(c=>c.match(k)).then(m=>m||new Response('Sem cópia guardada',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}})));return}
    // a page: the newest copy when the network answers in time, the saved copy otherwise
    e.respondWith(caches.open(V).then(c=>fresh(req,4000).then(r=>{if(r.ok)c.put(k,r.clone());return r}).catch(()=>c.match(k).then(m=>m||c.match(k.endsWith('/')?k+'index.html':k.replace(/index\.html$/,''))).then(m=>m||fetch(req)))));
    return}
  // icons, fonts and the rest: the saved copy at once, refreshed in the background
  e.respondWith(caches.open(V).then(c=>c.match(k).then(m=>{const net=fetch(req).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(m){e.waitUntil(net.catch(()=>{}));return m}return net})));
});
