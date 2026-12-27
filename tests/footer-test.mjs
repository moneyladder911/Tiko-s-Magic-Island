import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
function pages(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?pages(path.join(dir,e.name)):e.name==='index.html'?[path.join(dir,e.name)]:[])}
const all=pages('public');
assert.equal(all.length,25);
for(const f of all){
 const html=fs.readFileSync(f,'utf8');
 const pl=f.startsWith(path.join('public','pl')+path.sep);
 const footer=html.match(/<footer class="[^"]*island-footer[^"]*">([\s\S]*?)<\/footer>/)?.[1];
 assert(footer,f+' footer missing');
 assert.equal([...footer.matchAll(/class="island-footer-friend"/g)].length,4);
 for(const image of ['tico','momo','lulu','bubble'])assert(footer.includes('src="/'+image+'.webp"'));
 for(const network of ['youtube.com/@TikosMagicIsland','instagram.com/tikosmagicisland','tiktok.com/@tikosmagicisland'])assert(footer.includes(network));
 for(const link of pl?['/pl/rodzice/','/pl/studio/','/pl/wyspa/']:['/parents/','/educators/','/about/','/studios/','/partners/','/friends/','/pl/'])assert(footer.includes('href="'+link+'"'));
 assert(footer.includes('footer-language')&&footer.includes('© 2026 Tiko’s Magic Island'));
 assert(html.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));
 assert(html.includes('name="island-version" content="17.1"'));
 assert(!footer.includes('undefined'));
 const footerStyle=html.match(/footer\.island-footer\{[^}]+\}/)?.[0];
 assert(footerStyle&&footerStyle.includes('--footer-forest:#173f38')&&footerStyle.includes('--footer-gold:#ffcf55')&&footerStyle.includes('--footer-cream:#fffaf0')&&footerStyle.includes('--footer-mint:#d1e6d9'));
 assert(!footerStyle.includes('#192e50')&&!footerStyle.includes('#75548a61'));
}
console.log('PASS: bilingual footer artwork, links, language switch and responsive layout across all 25 pages.');
