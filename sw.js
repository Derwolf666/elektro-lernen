// Offline-Speicher mit automatischem Update:
// Eigene Dateien werden immer zuerst aus dem Netz geholt (neueste Version),
// ohne Internet kommt die zuletzt gespeicherte Version.
const C="elektro-lernen";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./icon-512-maskable.png"];

self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});

self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    // Netz zuerst, am Browser-Cache vorbei, dann Offline-Kopie
    e.respondWith(
      fetch(req,{cache:"no-cache"}).then(n=>{
        if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(req,cp))}
        return n;
      }).catch(()=>caches.match(req).then(r=>r||(req.mode==="navigate"?caches.match("./index.html"):undefined)))
    );
  }else{
    // Fremde Dateien (Schriften): Offline-Kopie zuerst
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(req,cp));return n})));
  }
});
