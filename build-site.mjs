import {mkdir,readFile,readdir,writeFile,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {buildPolish,polishPages} from './build-polish.mjs';
import {episodePL,gamesPL} from './polish-data.mjs';
const root=process.cwd(),output=path.join(root,'public');
const pages=[
 ['home','', 'Tiko’s Magic Island | Little adventures. Big wonders.','Discover Tiko’s Magic Island: original animated adventures, interactive learning games and magical stories for families.'],
 ['friends','friends','Meet the Friends','Meet Tico, Momo, Lulu and Bubble, four magical friends ready to learn and explore.'],
 ['island','island','Explore the Island','Explore six magical island environments and discover their treasures.'],
 ['watch','watch','Watch Adventures','Watch original short animated adventures with Tiko and friends.'],
 ['adventures','adventures','Interactive Adventures','Help the four island friends complete interactive learning adventures and collect passport stickers.'],
 ['play','play','Play & Learn','Play 33 early learning games covering numbers, English, shapes, colors and nature.'],
 ['passport','passport','My Island Passport','See completed adventures, collected stickers and learning treasures.'],
 ['stories','stories','Storybooks','Read illustrated stories about friendship, courage, patience and curiosity.'],
 ['create','create','Creative Studio','Discover coloring, puzzles, dress-up and music with the Magic Island friends.'],
 ['about','about','Our Story','Discover the original story and purpose behind Tiko’s Magic Island.'],
 ['parents','parents','For Parents & Families','Find family resources, printable activities and optional device-only learning progress controls.'],
 ['entertainment','entertainment','Magic Island Entertainment','Meet the island friends and discover original animated adventures and stories.'],
 ['academy','learn','Magic Island Learning','Play free games and follow guided learning paths for early numbers, shapes, words and discovery.'],
 ['educators','educators','For Educators','Explore free guided early-years activities, mini lessons and print-ready worksheets.'],
 ['studios','studios','Magic Island Studios','Explore original character-led animation and creative production for adult-facing brand and education campaigns.'],
 ['partners','partners','Brand Partnerships','Connect with Magic Island Studios to discuss education, creative campaigns and character collaborations.'],
 ['race','race','Magic Island Grand Prix','Choose an island racer and solve five interactive learning gates in a gentle racing game.']
];
await mkdir(output,{recursive:true});
const rootFiles=await readdir(root);
const episodeWebpIds=rootFiles.map(f=>/^episode-(\d+)\.webp$/.exec(f)).filter(Boolean).map(m=>Number(m[1]));
const catalogue=JSON.parse(await readFile(path.join(root,'episodes.json'),'utf8'));
const episodeIds=new Set();
for(const episode of catalogue){
 const id=episode.id;
 if(!Number.isInteger(id)||id<1||episodeIds.has(id)||!['title','tag','length','desc'].every(k=>typeof episode[k]==='string'&&episode[k].trim())||!episodePL[id]||!rootFiles.includes('episode-'+id+'.mp4')||!['webp','jpg'].some(ext=>rootFiles.includes('episode-'+id+'.'+ext)))throw new Error('Episode '+id+' needs a unique ID, metadata, Polish translation, video and poster.');
 if(episode.game&&!gamesPL.some(g=>g.slug===episode.game&&g.episode===id))throw new Error('Episode '+id+' has no matching bilingual game');
 if(episode.game&&id!==15&&!rootFiles.includes('challenge-'+id+'.webp'))throw new Error('Missing picture cards for episode '+id);
 episodeIds.add(id);
}
const shell=(await readFile(path.join(root,'index.html'),'utf8')).replace(/const episodes=\[[\s\S]*?\];\nconst games=/,()=> 'const episodes='+JSON.stringify(catalogue).replace(/</g,'\\u003c')+';\nconst games=').replace(/const optimizedEpisodeIds=\[[^\]]*\];/,'const optimizedEpisodeIds='+JSON.stringify(episodeWebpIds)+';');
const site='https://tikosmagicisland.com';
const escapeHTML=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
for(const [id,slug,title,description] of pages){
 const dir=path.join(output,slug);await mkdir(dir,{recursive:true});
 const pageTitle=id==='home'?title:title+' | Tiko’s Magic Island';
 const polishRoute=({home:'/pl/',friends:'/pl/wyspa/',island:'/pl/wyspa/',watch:'/pl/filmy/',entertainment:'/pl/filmy/',play:'/pl/gry/',academy:'/pl/gry/',adventures:'/pl/gry/',race:'/pl/gry/',stories:'/pl/bajki/',create:'/pl/tworczosc/',parents:'/pl/rodzice/',educators:'/pl/rodzice/',studios:'/pl/studio/',partners:'/pl/studio/',about:'/pl/'})[id]||'/pl/';
 const canonical=site+'/'+(slug?slug+'/':'');
 const seo='<link rel="canonical" href="'+canonical+'"><meta property="og:type" content="website"><meta property="og:title" content="'+escapeHTML(pageTitle)+'"><meta property="og:description" content="'+escapeHTML(description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+site+'/hero-friends.webp"><meta name="twitter:card" content="summary_large_image"><link rel="alternate" hreflang="en" href="'+canonical+'">';
 let html=shell.replace('</head>',seo+'</head>').replace('hreflang="pl" href="/pl/"','hreflang="pl" href="'+site+polishRoute+'"').replace('class="language-switch" href="/pl/"','class="language-switch" href="'+polishRoute+'"').replace(/<title>[^<]*<\/title>/, '<title>'+escapeHTML(pageTitle)+'</title>')
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escapeHTML(description)+'">')
  .replace(/<a class="nav-tab"([^>]+)data-route="([^"]+)"([^>]*)>/g,(tag,before,route,after)=>{const group=({friends:'island',adventures:'island',create:'island',academy:'play',race:'play',entertainment:'watch'})[id]||id;return tag.slice(0,-1)+(route===id?' aria-current="page"':route===group?' aria-current="location"':'')+'>'})
  .replace(/data-route-panel="([a-z]+)"(?: hidden)?/g,(_,view)=>'data-route-panel="'+view+'"'+(view===id?'':' hidden'));
 await writeFile(path.join(dir,'index.html'),html);
}
const assets=(await readdir(root)).filter(f=>/\.(jpg|webp|mp4|mp3|png)$/i.test(f)||['manifest.webmanifest','sw.js','episodes.json','polish.js','narration.js','offline.js','offline.html'].includes(f));
for(const file of assets)await copyFile(path.join(root,file),path.join(output,file));
// Versioned runtime assets avoid mixed releases at CDN/browser caches.
for(const file of ['polish.js','episodes.json'])await copyFile(path.join(root,file),path.join(output,file.replace('.', '-v16.')));
const episodeArt=rootFiles.filter(f=>/^episode-\d+\.(jpg|webp)$/.test(f)&&(!f.endsWith('.jpg')||!rootFiles.includes(f.replace('.jpg','.webp'))));
const narrationFiles=rootFiles.filter(f=>/^narration-(en|pl)-[1-4]-[1-6]\.mp3$/.test(f));
const narratorMap=Object.fromEntries(narrationFiles.map(f=>[f.slice(10,-4),f]));
const narration=await readFile(path.join(root,'narration.js'),'utf8');
await writeFile(path.join(output,'narration.js'),narration.replace('const recordings={};','const recordings='+JSON.stringify(narratorMap)+';'));
const worker=await readFile(path.join(root,'sw.js'),'utf8');
await writeFile(path.join(output,'sw.js'),worker.replace('const EPISODE_ART=[];','const EPISODE_ART='+JSON.stringify(episodeArt.map(f=>'/'+f))+';').replace('const NARRATION=[];','const NARRATION='+JSON.stringify(narrationFiles.map(f=>'/'+f))+';'));
await buildPolish(root,output);
const publicRoutes=[...pages.map(([,slug])=>"/"+(slug?slug+"/":"")),...polishPages.map(([slug])=>"/pl/"+(slug?slug+"/":""))];
await writeFile(path.join(output,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicRoutes.map(route=>"<url><loc>"+site+route+"</loc></url>").join("")}</urlset>\n`);
await writeFile(path.join(output,"robots.txt"),"User-agent: *\nAllow: /\nSitemap: "+site+"/sitemap.xml\n");
console.log('Built '+(pages.length+polishPages.length)+' dedicated pages and '+assets.length+' shared assets in public/.');
