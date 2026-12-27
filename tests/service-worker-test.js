const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path');
const handlers={},db=new Map(),scope='https://example.test/';
let connected=true,network=0,failAsset='';
function fileFor(url){let f=new URL(url,scope).pathname.slice(1);if(!f||f.endsWith('/'))f+='index.html';return f}
class Cache{
 constructor(){this.m=new Map()}
 async addAll(paths){for(const p of paths){const key=new URL(p,scope).href;assert(fs.existsSync(path.join(__dirname,'..','public',fileFor(key))),key);this.m.set(key,new Response('cached '+fileFor(key)))}}
 async put(r,response){this.m.set(typeof r==='string'?r:r.url,response.clone())}
 async match(r){return this.m.get(typeof r==='string'?r:r.url)?.clone()}
}
const caches={open:async id=>{if(!db.has(id))db.set(id,new Cache());return db.get(id)},keys:async()=>[...db.keys()],delete:async k=>db.delete(k)};
const self={registration:{scope},location:{origin:'https://example.test'},addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
const fetch=async req=>{network++;const u=typeof req==='string'?req:req.url;if(!connected||u.endsWith(failAsset)&&failAsset)throw Error('OFFLINE');assert(fs.existsSync(path.join(__dirname,'..','public',fileFor(u))),u);return new Response('online '+u)};
const ctx=vm.createContext({self,caches,fetch,URL,Response});
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','public','sw.js'),'utf8'),ctx);
(async()=>{let pending;handlers.install({waitUntil:p=>pending=p});await pending;const cache=db.get('tiko-island-v14-2');assert.equal(cache.m.size,1);assert.equal(network,0);
handlers.activate({waitUntil:p=>pending=p});await pending;
async function request(url,mode='cors',range=false){let res;handlers.fetch({request:{method:'GET',url:scope+url,mode,headers:{has:k=>!!range&&k==='range',get:k=>k==='range'?range:null}},respondWith:p=>res=p});return res?await res:undefined}
async function message(data){const messages=[];handlers.message({data,ports:[{postMessage:m=>messages.push(m)}],waitUntil:p=>pending=p});await pending;return messages;}
await message({type:'WARM_PAGE',path:'/',assets:[scope+'hero-friends-mobile.webp',scope+'island-hero-bg-mobile.webp','https://untrusted.example/no.webp',scope+'episode-9.mp4']});
assert.equal(cache.m.size,6);assert(!cache.m.has(scope+'episode-9.mp4'));
let res=await request('','navigate');assert.equal(await res.text(),'online '+scope);
res=await request('garden.webp');assert.equal(await res.text(),'online '+scope+'garden.webp');
const n=network;res=await request('garden.webp');assert.equal(network,n);assert.equal(await res.text(),'online '+scope+'garden.webp');
connected=false;res=await request('','navigate');assert.equal(await res.text(),'online '+scope);
res=await request('adventures/','navigate');assert.equal(await res.text(),'online '+scope);
res=await request('pl/gry/','navigate');assert.equal(await res.text(),'cached offline.html');
connected=true; const failed=await (async()=>{failAsset='race-bubble.webp';const m=await message({type:'DOWNLOAD_OFFLINE'});failAsset='';return m})();
assert.equal(failed.at(-1).type,'error');
const done=await message({type:'DOWNLOAD_OFFLINE'});assert.equal(done.at(-1).type,'complete');
const shell=vm.runInContext('SHELL',ctx);assert.equal(cache.m.size,new Set(shell).size);assert.equal(done.at(-2).done,shell.length);
connected=false;
for(const p of ['studios/','partners/','race/','pl/gry/','polish.js','polish-v14.js','episodes-v14.json','offline.js','card-studios-mobile.webp','race-bubble.webp','challenge-20.webp','episode-20.webp','play/','garden.webp','episodes.json','hero-friends.jpg']){
 const r=await request(p,p.endsWith('/')?'navigate':'cors');assert.equal(await r.text(),'online '+scope+p,p);
}
assert.equal(await request('episode-9.mp4'),undefined);assert.equal(await request('garden.webp','cors',true),undefined);
// Verify a future downloaded recording works with a browser's audio byte requests.
vm.runInContext("NARRATION.push('/narration-en-1-1.mp3')",ctx);
cache.m.set(scope+'narration-en-1-1.mp3',new Response('0123456789'));
let part=await request('narration-en-1-1.mp3','cors','bytes=2-5');assert.equal(part.status,206);assert.equal(await part.text(),'2345');assert.equal(part.headers.get('content-range'),'bytes 2-5/10');
part=await request('narration-en-1-1.mp3','cors','bytes=-3');assert.equal(await part.text(),'789');
part=await request('narration-en-1-1.mp3','cors','bytes=10-');assert.equal(part.status,416);
console.log('PASS: cached narration supports byte ranges, including suffix and unsatisfiable ranges.');
console.log('PASS: one-file startup, page-only warming, progressive caching, unvisited-page fallback, offline download with recoverable failure, all routes and assets available after download, no video/range or external prefetch.');
})().catch(e=>{console.error(e);process.exit(1)});
