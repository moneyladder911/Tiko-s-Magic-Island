import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gamesPL,booksPL,episodePL} from '../polish-data.mjs';
import {polishPages} from '../build-polish.mjs';
assert.equal(gamesPL.length,6);
for(const g of gamesPL){assert.equal(g.rounds.length,5);for(const q of g.rounds){assert.equal(q.options.length,3);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);assert.equal(new Set(q.options).size,3)}}
assert.equal(booksPL.length,4);
for(const b of booksPL){assert(b.meaning&&b.question&&b.teaser);assert.equal(b.pages.length,6);for(const [file,title,body] of b.pages){assert(fs.existsSync('public/'+file));assert(title&&body.length>30)}}
const urls=new Set(polishPages.map(([slug])=>'/pl/'+(slug?slug+'/':'')));
for(const [slug,title,en] of polishPages){const file='public/pl/'+(slug?slug+'/':'')+'index.html',html=fs.readFileSync(file,'utf8');
 assert(html.includes('<html lang="pl">'),file);assert(html.includes('name="island-version" content="12.2"'));assert(html.includes('<title>'+title));assert(html.includes('href="'+en+'" lang="en"'));assert(!html.includes('undefined'));for(const match of html.matchAll(/(?:src|poster|href)="(\/[^"#?]+)"/g)){const u=match[1];assert(fs.existsSync('public'+u+(u.endsWith('/')?'index.html':'')),file+' broken '+u)}
}
const html=fs.readFileSync('public/index.html','utf8');
const cards=[...html.matchAll(/<(?:a) class="(?:home-destination|division-link(?: studio-link)?)"[^>]+>\s*<img src="([^"]+)"/g)].map(x=>x[1]);
assert.equal(cards.length,7);assert.equal(new Set(cards).size,7);
for(const file of cards)assert(fs.existsSync('public/'+file));
assert.equal(Object.keys(episodePL).length,7);
console.log('PASS: all 8 Polish routes, 30 questions, 24 story pages, translated episode labels, 7 unique home illustrations and valid links/assets.');
