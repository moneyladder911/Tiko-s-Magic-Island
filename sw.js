// Shared shell for every dedicated page. Video streaming remains network-only.
const CACHE='tiko-island-v10-1';
const ART=['tico.jpg','momo.jpg','lulu.jpg','bubble.jpg','hero-friends.jpg','island-hero-bg.jpg','magic-island.jpg','treehouse.jpg','jungle.jpg','garden.jpg','lagoon.jpg','forest.jpg','compass.jpg','banana.jpg','flower.jpg','pearl.jpg','icon-192.png','icon-512.png','episode-1.jpg','episode-2.jpg','episode-5.jpg','episode-6.jpg','episode-7.jpg','episode-8.jpg','episode-9.jpg','race-tico.jpg','race-momo.jpg','race-lulu.jpg','race-bubble.jpg','card-explore.jpg','card-play.jpg','card-story.jpg','card-create.jpg','card-entertainment.jpg','card-learning.jpg','card-studios.jpg','card-polish.jpg'];
const PAGES=['/','/friends/','/island/','/watch/','/adventures/','/play/','/passport/','/stories/','/create/','/about/','/parents/','/entertainment/','/learn/','/educators/','/studios/','/partners/','/race/','/pl/','/pl/wyspa/','/pl/gry/','/pl/bajki/','/pl/filmy/','/pl/tworczosc/','/pl/rodzice/','/pl/studio/'];
const ASSETS=['/episodes.json','/manifest.webmanifest','/polish.js',...ART.map(x=>'/'+x)];
const SHELL=[...PAGES,...ASSETS];
const scope=self.registration.scope;
const urls=new Set(SHELL.map(p=>new URL(p,scope).href));
const routePath=pathname=>pathname.replace(/index\.html$/,'').replace(/\/+$/,'')+'/';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('tiko-island-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin!==self.location.origin||req.headers.has('range')||url.pathname.endsWith('.mp4'))return;
 const route=routePath(url.pathname),knownPage=req.mode==='navigate'&&PAGES.includes(route);
 if(knownPage||url.pathname==='/episodes.json'){
  const key=knownPage?new URL(route,scope).href:new URL('/episodes.json',scope).href;
  event.respondWith(fetch(req).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(key,response.clone())}return response}).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(key)||new Response('Offline',{status:503})}));return;
 }
 if(!urls.has(url.href)||req.mode==='navigate')return;
 event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(req)||fetch(req).then(async response=>{if(response.ok)await cache.put(req,response.clone());return response})));
});
