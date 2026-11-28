const CACHE='turare-v2';
const FILES=["./", "index.html", "css/app.css", "js/app.js", "manifest.webmanifest", "assets/logo.png", "assets/google.png", "assets/favicon.png", "assets/icon-192.png", "assets/icon-512.png", "fonts/poppins-400.woff", "fonts/poppins-500.woff", "fonts/poppins-600.woff", "fonts/poppins-700.woff"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
