import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=path=>fs.readFileSync('public/'+path,'utf8');
const english=[['','home'],['watch','watch'],['play','play'],['stories','stories'],['island','island'],['friends','island'],['adventures','island'],['create','island'],['learn','play'],['race','play'],['entertainment','watch'],['passport',null],['parents',null],['educators',null],['about',null],['studios',null],['partners',null]];
const polish=[['',''],['filmy','filmy'],['gry','gry'],['bajki','bajki'],['wyspa','wyspa'],['tworczosc','wyspa'],['rodzice',null],['studio',null]];
for(const [slug,group] of english){
 const html=read((slug?slug+'/':'')+'index.html');
 const nav=html.match(/<div class="links" id="site-nav-links">([\s\S]*?)<\/div>/)[1];
 assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['/','/watch/','/play/','/stories/','/island/']);
 assert.deepEqual([...nav.matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1]),['Home','Watch','Play','Stories','Explore']);
 assert.equal([...nav.matchAll(/aria-hidden="true"/g)].length,5);
 assert(!html.includes('id="menu-toggle"'));
 const active=nav.match(/data-route="([^"]+)"[^>]*aria-current="(page|location)"/);
 assert.equal(active?.[1]??null,group);
 if(group)assert.equal(active[2],slug===group||!slug?'page':'location');
 assert(html.includes('data-overview="true"'));
 assert(html.includes('class="btn nav-passport"')&&html.includes('class="language-switch"'));
 assert(html.includes('href="/parents/"')&&html.includes('href="/studios/"'));
 assert(html.includes('grid-template-columns:repeat(5,minmax(0,1fr))')&&html.includes('env(safe-area-inset-bottom'));
}
for(const [slug,group] of polish){
 const html=read('pl/'+(slug?slug+'/':'')+'index.html');
 const nav=html.match(/<nav id="pl-nav-links"[^>]*>([\s\S]*?)<\/nav>/)[1];
 assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['/pl/','/pl/filmy/','/pl/gry/','/pl/bajki/','/pl/wyspa/']);
 assert.deepEqual([...nav.matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1]),['Dom','Oglądaj','Graj','Bajki','Odkrywaj']);
 assert.equal([...nav.matchAll(/aria-hidden="true"/g)].length,5);
 const active=nav.match(/href="([^"]+)" aria-current="(page|location)"/);
 assert.equal(active?.[1]??null,group===null?null:'/pl/'+(group?group+'/':''));
 if(group!==null)assert.equal(active[2],slug===group?'page':'location');
 assert(!html.includes('id="pl-menu"'));
 assert(html.includes('class="pl-parents-link"')&&html.includes('class="pl-lang pl-language"'));
 assert(html.includes('href="/pl/studio/"')&&html.includes('env(safe-area-inset-bottom'));
}
for(const [page,links] of [['island',['/friends/','/adventures/','/create/']],['play',['/learn/','/race/']]]){
 const shortcut=read(page+'/index.html').match(new RegExp('aria-label="'+(page==='island'?'More island activities':'More ways to learn')+'"[^>]*>([\\s\\S]*?)</nav>'))[1];
 assert.deepEqual([...shortcut.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),links);
}
assert(read('pl/wyspa/index.html').includes('class="pl-section-shortcuts" aria-label="Więcej zabawy"><a href="/pl/tworczosc/"'));
console.log('PASS: all 25 pages use the same five direct, accessible navigation tabs in their language; all grouped destinations and secondary links preserved.');
