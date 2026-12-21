// Cache only the static island learning experience. Videos stay network-only.
const CACHE='tiko-island-v7-1';
const ART=['tico.jpg','momo.jpg','lulu.jpg','bubble.jpg','hero-friends.jpg','island-hero-bg.jpg','magic-island.jpg','treehouse.jpg','jungle.jpg','garden.jpg','lagoon.jpg','forest.jpg','compass.jpg','banana.jpg','flower.jpg','pearl.jpg','icon-192.png','icon-512.png','episode-1.jpg','episode-2.jpg','episode-5.jpg','episode-6.jpg','episode-7.jpg','episode-8.jpg','episode-9.jpg'];
const SHELL=['./','./index.html','./episodes.json','./manifest.webmanifest',...ART.map(f=>'./'+f)];
const scope=self.registration.scope;
const shellURLs=new Set(SHELL.map(p=>new URL(p,scope).href));
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('tiko-island-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin!==self.location.origin||req.headers.has('range')||url.pathname.endsWith('.mp4'))return;
 if(req.mode==='navigate'||url.href===new URL('./episodes.json',scope).href){
  event.respondWith(fetch(req).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(req.mode==='navigate'?new URL('./',scope).href:req,response.clone())}return response}).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(req.mode==='navigate'?new URL('./',scope).href:req)||new Response('Offline',{status:503})}));return;
 }
 if(!shellURLs.has(url.href))return;
 event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(req)||fetch(req).then(async response=>{if(response.ok)await cache.put(req,response.clone());return response})));
});
