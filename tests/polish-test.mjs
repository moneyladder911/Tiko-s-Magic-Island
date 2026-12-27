import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gamesPL,booksPL,episodePL} from '../polish-data.mjs';
import {polishPages} from '../build-polish.mjs';
assert.equal(gamesPL.length,33);assert.equal(new Set(gamesPL.map(g=>g.id)).size,33);assert.equal(new Set(gamesPL.map(g=>g.slug)).size,33);assert.equal(gamesPL.find(g=>g.slug==="alphabet").rounds.length,26);
for(const g of gamesPL){assert(g.rounds.length>0);for(const q of g.rounds){if(q.kind==='tap'){assert(q.count>0);continue}assert.equal(q.options.length,q.kind==='quantity'?2:q.kind==='fruit'?q.fruits.length:3);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.equal(new Set(q.options).size,q.options.length)}}
for(const g of gamesPL.slice(6))for(const q of g.rounds){
 if(q.kind==='fruit')assert(q.options[q.answer].startsWith(q.fruits[q.removed]));
 if(q.kind==='door')assert.equal(q.options[q.answer],q.visual);
 if(q.kind==='quantity'){const more=q.prompt.includes('więcej');assert.equal(q.answer,(more?q.counts[0]>q.counts[1]:q.counts[0]<q.counts[1])?0:1)}
}
assert.equal(booksPL.length,4);
for(const b of booksPL){assert(b.meaning&&b.question&&b.teaser);assert.equal(b.pages.length,6);for(const [file,title,body] of b.pages){assert(fs.existsSync('public/'+file));assert(title&&body.length>30)}}
const urls=new Set(polishPages.map(([slug])=>'/pl/'+(slug?slug+'/':'')));
for(const [slug,title,en] of polishPages){const file='public/pl/'+(slug?slug+'/':'')+'index.html',html=fs.readFileSync(file,'utf8');
 assert(html.includes('<html lang="pl">'),file);assert(html.includes('name="island-version" content="17.1"'));assert(html.includes('<title>'+title));assert(html.includes('href="'+en+'" lang="en"'));assert(!html.includes('undefined'));for(const match of html.matchAll(/(?:src|poster|href)="(\/[^"#?]+)"/g)){const u=match[1];assert(fs.existsSync('public'+u+(u.endsWith('/')?'index.html':'')),file+' broken '+u)}
}
const html=fs.readFileSync('public/index.html','utf8');
const cards=[...html.matchAll(/<(?:a) class="(?:home-destination|division-link(?: studio-link)?)"[^>]+>\s*<img src="([^"]+)"/g)].map(x=>x[1]);
assert.equal(cards.length,7);assert.equal(new Set(cards).size,7);
for(const file of cards)assert(fs.existsSync('public/'+file));
const island=fs.readFileSync('public/pl/wyspa/index.html','utf8');
for(const tint of ['#e8faf3','#fff4d9','#fff0f7','#eaf5ff'])assert(island.includes('background:'+tint));
assert(island.includes('Morski detektyw')&&!island.includes('Odkrywca oceanów'));
const manifest=JSON.parse(fs.readFileSync('episodes.json','utf8'));
assert.deepEqual(Object.keys(episodePL).map(Number),manifest.map(e=>e.id));
assert.equal(manifest.length,18);
const films=fs.readFileSync('public/pl/filmy/index.html','utf8');
assert.deepEqual([...films.matchAll(/data-video="(\d+)"/g)].map(m=>Number(m[1])),manifest.map(e=>e.id).sort((a,b)=>b-a));
assert(films.includes('game=missing-fruit')&&films.includes('game=magic-doors')&&films.includes('game=alphabet'));assert(films.includes('data-pl-category=')&&films.includes('id="pl-video-dialog"'));assert(fs.readFileSync('public/sitemap.xml','utf8').includes('https://tikosmagicisland.com/pl/filmy/'));assert(fs.readFileSync('public/robots.txt','utf8').includes('Sitemap: https://tikosmagicisland.com/sitemap.xml'));
console.log('PASS: all 8 Polish routes, 182 Polish rounds, 24 story pages, translated episode labels, 7 unique home illustrations and valid links/assets.');

for(const e of manifest.filter(x=>x.game)){
 const game=gamesPL.find(g=>g.slug===e.game);assert(game&&game.episode===e.id&&game.rounds.length===5);
 assert(films.includes('data-game-href="/pl/gry/?game='+e.game+'"'));
 assert(fs.statSync('public/episode-'+e.id+'.mp4').size>0);
 if(e.id!==15)assert(fs.statSync('public/challenge-'+e.id+'.webp').size>0);
}
assert(films.includes('id="pl-video-game"'));
console.log('PASS: six bilingual episode challenge links and all new media assets.');

assert(films.includes('src="/polish-v16.js"'));
assert.equal(fs.readFileSync('public/polish-v16.js','utf8'),fs.readFileSync('polish.js','utf8'));
assert.equal(fs.readFileSync('public/episodes-v16.json','utf8'),fs.readFileSync('episodes.json','utf8'));
console.log('PASS: versioned Polish runtime and episode catalogue are built from current source.');
const plGamesHtml=fs.readFileSync('public/pl/gry/index.html','utf8');
const cardIds=[...plGamesHtml.matchAll(/data-game-id="(\d+)"/g)].map(m=>Number(m[1]));
assert.equal(cardIds.length,33);assert.equal(new Set(cardIds).size,33);assert.deepEqual(cardIds.slice(0,6),[32,31,30,29,28,27]);
assert.equal([...plGamesHtml.matchAll(/class="pl-game-topic"/g)].length,33);
assert(plGamesHtml.includes('id="pl-game-session" class="pl-section pl-game-session" hidden'));
assert(plGamesHtml.includes('data-pl-friend="bubble"')&&plGamesHtml.includes('id="pl-character-badges"'));
for(const e of manifest.filter(e=>e.tag==='Learning')){
 const card=films.match(new RegExp('<article class="pl-card pl-video-card"[^>]*>[\\s\\S]*?data-video="'+e.id+'"[^>]*data-game-href="([^"]+)"'));
 assert(card&&card[1].startsWith('/pl/gry/?game='),'Missing Polish learning game: '+e.id);
 assert(gamesPL.some(g=>card[1]==='/pl/gry/?game='+g.slug));
}
const plHome=fs.readFileSync('public/pl/index.html','utf8');assert(plHome.includes('/pl/filmy/?episode=20')&&plHome.includes('/pl/gry/?game=magic-weather'));
console.log('PASS: Polish illustrated library, all learning episode links, latest lesson and character badges.');
