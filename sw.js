const PREFIX='resell-scout-phase1-';
const CACHE=PREFIX+'2';
const FILES=['./','./index.html','./style.css','./app.mjs','./guide-data.mjs','./products.mjs',
  './search.mjs','./storage.mjs','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
const ROOT=new URL('./',self.location.href);
const urls=FILES.map(path=>new URL(path,ROOT).href);
const cachedURLs=new Set(urls);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const {request}=event;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==ROOT.origin) return;
  if(request.mode==='navigate' && [ROOT.pathname,new URL('index.html',ROOT).pathname].includes(url.pathname)) {
    event.respondWith(caches.open(CACHE).then(cache=>cache.match(ROOT.href)));
  } else if(cachedURLs.has(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request))??fetch(request)));
  }
});
