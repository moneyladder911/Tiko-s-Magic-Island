import {mkdir,readFile,readdir,writeFile,copyFile} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(),output=path.join(root,'public');
const pages=[
 ['home','', 'Tiko’s Magic Island | Little adventures. Big wonders.','Discover Tiko’s Magic Island: original animated adventures, interactive learning games and magical stories for families.'],
 ['friends','friends','Meet the Friends','Meet Tico, Momo, Lulu and Bubble, four magical friends ready to learn and explore.'],
 ['island','island','Explore the Island','Explore six magical island environments and discover their treasures.'],
 ['watch','watch','Watch Adventures','Watch original short animated adventures with Tiko and friends.'],
 ['adventures','adventures','Interactive Adventures','Help the four island friends complete interactive learning adventures and collect passport stickers.'],
 ['play','play','Play & Learn','Play 23 early learning games covering numbers, English, shapes, colors and nature.'],
 ['passport','passport','My Island Passport','See completed adventures, collected stickers and learning treasures.'],
 ['stories','stories','Storybooks','Read illustrated stories about friendship, courage, patience and curiosity.'],
 ['create','create','Creative Studio','Discover coloring, puzzles, dress-up and music with the Magic Island friends.'],
 ['about','about','Our Story','Discover the original story and purpose behind Tiko’s Magic Island.'],
 ['parents','parents','For Parents & Families','Find family resources, printable activities and optional device-only learning progress controls.']
];
await mkdir(output,{recursive:true});
const shell=await readFile(path.join(root,'index.html'),'utf8');
const escapeHTML=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
for(const [id,slug,title,description] of pages){
 const dir=path.join(output,slug);await mkdir(dir,{recursive:true});
 const pageTitle=id==='home'?title:title+' | Tiko’s Magic Island';
 let html=shell.replace(/<title>[^<]*<\/title>/, '<title>'+escapeHTML(pageTitle)+'</title>')
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escapeHTML(description)+'">')
  .replace(/data-route-panel="([a-z]+)"(?: hidden)?/g,(_,view)=>'data-route-panel="'+view+'"'+(view===id?'':' hidden'));
 await writeFile(path.join(dir,'index.html'),html);
}
const assets=(await readdir(root)).filter(f=>/\.(jpg|mp4|png)$/i.test(f)||['manifest.webmanifest','sw.js','episodes.json'].includes(f));
for(const file of assets)await copyFile(path.join(root,file),path.join(output,file));
console.log('Built '+pages.length+' dedicated pages and '+assets.length+' shared assets in public/.');
