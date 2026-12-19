const cacheName='cube-academy-v6'
const files=['./','./index.html','./style.css','./app.js','./cube.js','./lessons.js','./cases.js','./diagrams.js','./guide.css','./physical.css','./practice.js','./timer.js?v=6','./viewer.js','./demo.js','./demo.css?v=5','./cube.svg','./manifest.webmanifest','./beginner.js','./levels.css']
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cube-academy-')&&k!==cacheName).map(k=>caches.delete(k))))])))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!files.some(f=>new URL(f,self.location).href===event.request.url))return
 event.respondWith(fetch(event.request).then(res=>{
  if(res.ok){const duplicate=res.clone();caches.open(cacheName).then(c=>c.put(event.request,duplicate))}
  return res
 }).catch(()=>caches.match(event.request)))
})
