// Lightweight startup, progressive cache, explicit offline download. Videos remain network-only.
const CACHE='tiko-island-v17-1';
const ART=['challenge-14.webp','challenge-17.webp','challenge-18.webp','challenge-19.webp','challenge-20.webp','story-compass.webp','story-compass-mobile.webp','jungle-story-mobile.webp','garden-story-mobile.webp','lagoon-story-mobile.webp','tico.webp','momo.webp','lulu.webp','bubble.webp','hero-friends.webp','island-hero-bg.webp','magic-island.webp','treehouse.webp','jungle.webp','garden.webp','lagoon.webp','forest.webp','compass.webp','banana.webp','flower.webp','pearl.webp','hero-friends-mobile.webp','island-hero-bg-mobile.webp','icon-192.png','icon-512.png','episode-1.webp','episode-2.webp','episode-5.webp','episode-6.webp','episode-7.webp','episode-8.webp','episode-9.webp','race-tico.webp','race-momo.webp','race-lulu.webp','race-bubble.webp','card-explore.webp','card-play.webp','card-story.webp','card-create.webp','card-entertainment.webp','card-learning.webp','card-studios.webp','card-polish.webp'];
const PAGES=['/','/friends/','/island/','/watch/','/adventures/','/play/','/passport/','/stories/','/create/','/about/','/parents/','/entertainment/','/learn/','/educators/','/studios/','/partners/','/race/','/pl/','/pl/wyspa/','/pl/gry/','/pl/bajki/','/pl/filmy/','/pl/tworczosc/','/pl/rodzice/','/pl/studio/'];
const EPISODE_ART=[];
const NARRATION=[];
const ORIGINAL_WALLPAPERS=['/magic-island.jpg','/hero-friends.jpg','/tico.jpg','/momo.jpg','/lulu.jpg','/bubble.jpg'];
const ASSETS=[...NARRATION,'/narration.js',...EPISODE_ART,...ORIGINAL_WALLPAPERS,...ART.filter(x=>x.startsWith('card-')).map(x=>'/'+x.replace('.webp','-mobile.webp')),'/episodes.json','/episodes-v16.json','/manifest.webmanifest','/polish.js','/polish-v16.js','/offline.js',...ART.map(x=>'/'+x)];
const CORE=['/offline.html'];
const SHELL=[...new Set([...PAGES,...ASSETS,...CORE])];
const scope=self.registration.scope;
const urls=new Set(SHELL.map(p=>new URL(p,scope).href));
const routePath=pathname=>pathname.replace(/index\.html$/,'').replace(/\/+$/,'')+'/';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('tiko-island-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
async function save(cache,url){if(!await cache.match(url)){const response=await fetch(url);if(!response.ok)throw Error('Download failed');await cache.put(url,response)}}
self.addEventListener('message',event=>{
 const {type,path,assets}=event.data||{};
 if(type==='WARM_PAGE'){
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);const route=routePath(path||'/');const selected=[new URL(route,scope).href,new URL('/offline.js',scope).href,new URL('/narration.js',scope).href,...(route.startsWith('/pl/')?[new URL('/polish-v16.js',scope).href]:[]),...(Array.isArray(assets)?assets:[])].filter(u=>urls.has(u));await Promise.allSettled([...new Set(selected)].map(url=>save(cache,url)))})());return;
 }
 if(type!=='DOWNLOAD_OFFLINE'||!event.ports[0])return;
 const port=event.ports[0];
 event.waitUntil((async()=>{let done=0,failed=0;try{const cache=await caches.open(CACHE),pending=[...SHELL];await Promise.all(Array.from({length:3},async()=>{while(pending.length){const path=pending.shift();try{await save(cache,new URL(path,scope).href)}catch{failed++}done++;port.postMessage({type:'progress',done,total:SHELL.length})}}));port.postMessage({type:failed?'error':'complete'})}catch{port.postMessage({type:'error'})}})());
});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin!==self.location.origin||url.pathname.endsWith('.mp4'))return;
 if(req.headers.has('range')){
  if(!NARRATION.includes(url.pathname))return;
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE),cached=await cache.match(url.href);
   if(!cached)return fetch(req);
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range')||'');
   if(!match||(!match[1]&&!match[2]))return fetch(req);
   const bytes=await cached.arrayBuffer(),size=bytes.byteLength;
   const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
   const end=match[1]&&match[2]?Math.min(Number(match[2]),size-1):size-1;
   if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
   return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  })());return;
 }
 const route=routePath(url.pathname),knownPage=req.mode==='navigate'&&PAGES.includes(route);
 if(knownPage||['/episodes.json','/episodes-v16.json'].includes(url.pathname)){
  const key=knownPage?new URL(route,scope).href:new URL(url.pathname,scope).href;
  event.respondWith(fetch(req).then(async response=>{if(response.ok){try{const cache=await caches.open(CACHE);await cache.put(key,response.clone())}catch{}}return response}).catch(async()=>{const cache=await caches.open(CACHE);const exact=await cache.match(key);if(exact)return exact;if(knownPage&&!route.startsWith('/pl/')){for(const page of PAGES.filter(p=>!p.startsWith('/pl/'))){const shell=await cache.match(new URL(page,scope).href);if(shell)return shell}}return (knownPage?await cache.match(new URL('/offline.html',scope).href):null)||new Response('Offline',{status:503})}));return;
 }
 if(!urls.has(url.href)||req.mode==='navigate')return;
 event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(req)||fetch(req).then(async response=>{if(response.ok){try{await cache.put(req,response.clone())}catch{}}return response})));
});
