const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path');
const handlers={},db=new Map(),scope='https://example.test/';
let connected=true,network=0;
class Cache{
 constructor(){this.m=new Map()}
 async addAll(paths){for(const p of paths){const key=new URL(p,scope).href;let f=new URL(key).pathname.slice(1);if(f===''||f.endsWith('/'))f+='index.html';assert(fs.existsSync(path.join(__dirname,'..','public',f)),f);this.m.set(key,new Response('cached '+f))}}
 async put(r,response){this.m.set(typeof r==='string'?r:r.url,response)}
 async match(r){return this.m.get(typeof r==='string'?r:r.url)}
}
const caches={open:async id=>{if(!db.has(id))db.set(id,new Cache());return db.get(id)},keys:async()=>[...db.keys()],delete:async k=>db.delete(k)};
const self={registration:{scope},location:{origin:'https://example.test'},addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
const fetch=async req=>{network++;if(!connected)throw Error('OFFLINE');return new Response('online '+req.url)};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8'),{self,caches,fetch,URL,Response});
(async()=>{let pending;handlers.install({waitUntil:p=>pending=p});await pending;assert.equal(db.get('tiko-island-v10-1').m.size,65);
handlers.activate({waitUntil:p=>pending=p});await pending;
async function request(url,mode='cors',range=false){let res;handlers.fetch({request:{method:'GET',url:scope+url,mode,headers:{has:k=>range&&k==='range'}},respondWith:p=>res=p});return res?await res:undefined}
let res=await request('','navigate');assert.equal(await res.text(),'online '+scope);
connected=false;res=await request('','navigate');assert.equal(await res.text(),'online '+scope);
res=await request('adventures/','navigate');assert.equal(await res.text(),'cached adventures/index.html');
res=await request('studios/','navigate');assert.equal(await res.text(),'cached studios/index.html');
res=await request('partners/','navigate');assert.equal(await res.text(),'cached partners/index.html');
res=await request('race/','navigate');assert.equal(await res.text(),'cached race/index.html');
res=await request('pl/gry/','navigate');assert.equal(await res.text(),'cached pl/gry/index.html');
res=await request('polish.js');assert.equal(await res.text(),'cached polish.js');
res=await request('card-studios.jpg');assert.equal(await res.text(),'cached card-studios.jpg');
res=await request('race-bubble.jpg');assert.equal(await res.text(),'cached race-bubble.jpg');
res=await request('play/','navigate');assert.equal(await res.text(),'cached play/index.html');
res=await request('garden.jpg');assert.equal(await res.text(),'cached garden.jpg');
res=await request('episodes.json');assert.equal(await res.text(),'cached episodes.json');
assert.equal(await request('episode-9.mp4'),undefined);assert.equal(await request('garden.jpg','cors',true),undefined);
console.log('PASS: service-worker precache of every asset, offline navigation, offline artwork and catalogue, video/range excluded.');
})().catch(e=>{console.error(e);process.exit(1)});
