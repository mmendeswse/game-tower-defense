// M Games: keeps every game on the device so it opens without internet.
// Pages are fetched fresh when online (so updates arrive on reload) and come from the device when offline.
const V='m-games-3';
const PAGES=['./','torres/','kart/'];
const FILES=[...PAGES,'index.html','manifest.webmanifest','favicon-16.png','favicon-32.png','favicon-64.png','logo-180.png','logo-192.png','logo-512.png','logo-maskable-512.png','m64.png',
  'fonts/fonts.css','fonts/pixelify-sans-latin-89e50a.woff2','fonts/pixelify-sans-latin-ext-aad950.woff2','fonts/press-start-2p-latin-0961ba.woff2','fonts/press-start-2p-latin-ext-9a3cc1.woff2',
  'torres/index.html','torres/manifest.webmanifest','torres/favicon-32.png','torres/favicon-64.png','torres/favicon-192.png','torres/icon-180.png','torres/icon-192.png','torres/icon-512.png','torres/icon-maskable-512.png',
  'kart/index.html','kart/manifest.webmanifest','kart/icon-64.png','kart/icon-180.png','kart/icon-192.png','kart/icon-512.png','kart/icon-maskable-512.png'];
const BASE=new URL('./',self.location).href;
const key=u=>{const x=new URL(u);x.search='';x.hash='';return x.href};
const isPage=k=>k.endsWith('/')||k.endsWith('.html');
// a page is kept only when it arrived whole, so a cut-off download never replaces a good copy
async function keep(c,k,r){if(!isPage(k)){await c.put(k,r);return true}
  const t=await r.text();if(!/<\/html>\s*$/i.test(t))return false;
  await c.put(k,new Response(t,{status:200,headers:{'content-type':r.headers.get('content-type')||'text/html; charset=utf-8'}}));return true}
// one file: up to three tries on the network, then the copy an older version kept
async function getOne(c,f){const u=BASE+f,k=key(u);
  for(let i=0;i<3;i++){try{const r=await fetch(new Request(u,{cache:'reload'}));if(r.ok&&!r.redirected&&await keep(c,k,r))return true}catch(_){}}
  const old=await caches.match(k);if(old&&await keep(c,k,old))return true;return false}
// stores whatever is still missing; the game pages first, then the rest
let filling=null;
function fill(){return filling||(filling=(async()=>{const c=await caches.open(V);const miss=async f=>!(await c.match(key(BASE+f)));let ok=true;
  for(const f of PAGES)if(await miss(f)&&!(await getOne(c,f)))ok=false;
  await Promise.all(FILES.slice(PAGES.length).map(async f=>{if(await miss(f)&&!(await getOne(c,f)))ok=false}));
  return ok})().finally(()=>{filling=null}))}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('m-games-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// a page asks to top up the store; the answer says when every game is on the device
self.addEventListener('message',e=>{if(e.data&&e.data.t==='refresh'){const k=key(e.data.u);e.waitUntil(caches.open(V).then(async c=>{let ok=false;try{const r=await fetch(new Request(k,{cache:'reload'}));ok=r.ok&&!r.redirected&&await keep(c,k,r)}catch(_){}if(e.source)e.source.postMessage({t:'refreshed',ok})}));return}
  if(!e.data||e.data.t!=='fill')return;e.waitUntil(fill().then(ok=>{if(ok&&e.source)e.source.postMessage({t:'ready',v:V})}))});
const NONE=()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sem internet</title><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#1c1048;color:#fff;font:17px/1.4 system-ui,-apple-system,sans-serif;text-align:center;padding:24px;box-sizing:border-box"><div><p style="font-size:22px;font-weight:700">Sem internet</p><p>Este jogo ainda não foi guardado neste aparelho.<br>Abra uma vez com internet e espere aparecer<br>“Pronto para jogar sem internet”.</p></div>',{status:503,headers:{'content-type':'text/html; charset=utf-8'}});
function fresh(req,ms){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);fetch(req).then(r=>{clearTimeout(t);ok(r)},e=>{clearTimeout(t);no(e)})})}
function saved(c,k){return c.match(k).then(m=>m||c.match(k.endsWith('/')?k+'index.html':k.replace(/index\.html$/,'')))}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!req.url.startsWith(BASE))return;
  const k=key(req.url),page=req.mode==='navigate'||k.endsWith('/')||k.endsWith('.html');
  if(page){
    // ?swoff=1 acts as if the network were down, to check that a page opens from the saved copy
    if(new URL(req.url).searchParams.has('swoff')){e.respondWith(caches.open(V).then(c=>saved(c,k)).then(m=>m||NONE()));return}
    // a page: the newest copy when the network answers in time, the saved copy otherwise
    e.respondWith(caches.open(V).then(c=>fresh(req,4000).then(r=>{if(r.ok&&!r.redirected)keep(c,k,r.clone()).catch(()=>{});return r}).catch(()=>saved(c,k).then(m=>m||fetch(req).catch(NONE)))));
    return}
  // icons, fonts and the rest: the saved copy at once, refreshed in the background
  e.respondWith(caches.open(V).then(c=>c.match(k).then(m=>{const net=fetch(req).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(m){e.waitUntil(net.catch(()=>{}));return m}return net})));
});
