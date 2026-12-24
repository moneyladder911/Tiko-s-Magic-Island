const fs=require('fs'),vm=require('vm'),assert=require('assert');
const markup=fs.readFileSync('public/pl/bajki/index.html','utf8');
const data=markup.match(/<script[^>]*id="pl-data"[^>]*>([\s\S]*?)<\/script>/)[1];
let rebuilds=0,scrolls=0,narrated=[];
class E{constructor(){this.dataset={};this.attrs={};this.textContent='';this.hidden=false;this.disabled=false}set innerHTML(h){this._html=h;rebuilds++}get innerHTML(){return this._html}setAttribute(k,v){this.attrs[k]=v}focus(){}scrollIntoView(){scrolls++}}
const ids=['pl-data','pl-book','pl-book-list','pl-story-art','pl-page-number','pl-story-title','pl-story-body','pl-story-reflection','pl-story-meaning','pl-story-question','pl-prev','pl-next-page','pl-voice-status','pl-voice','pl-speak','pl-close-book'];
const els=Object.fromEntries(ids.map(k=>[k,new E()]));els['pl-data'].textContent=data;
const cards=Array.from({length:4},(_,i)=>Object.assign(new E(),{dataset:{book:String(i)}}));
els['pl-book-list'].querySelectorAll=()=>cards;els['pl-book-list'].querySelector=()=>cards[0];
const window={location:{search:''},addEventListener(){},IslandNarrator:{configure(){},stop(){},playPage:(lang,b,p)=>{narrated.push([lang,b,p]);return true}}};
vm.runInNewContext(fs.readFileSync('polish.js','utf8'),{window,URLSearchParams,document:{getElementById:k=>els[k]||null,addEventListener(){}}});
cards[0].onclick();assert(els['pl-page-number'].textContent.includes('Strona 1 z 6'));assert.equal(rebuilds,1);assert.equal(scrolls,1);
els['pl-speak'].onclick();els['pl-next-page'].onclick();els['pl-next-page'].onclick();assert.deepEqual(narrated,[['pl',1,1],['pl',1,2],['pl',1,3]]);
els['pl-speak'].onclick();for(let i=0;i<3;i++)els['pl-next-page'].onclick();assert.equal(narrated.length,3);assert.equal(rebuilds,1);assert.equal(scrolls,1);assert.equal(els['pl-story-reflection'].hidden,false);assert(els['pl-next-page'].textContent.includes('Zakończ bajkę'));
els['pl-prev'].onclick();assert(els['pl-story-reflection'].hidden);els['pl-next-page'].onclick();els['pl-next-page'].onclick();assert(els['pl-book'].hidden);assert(!els['pl-book-list'].hidden);
console.log('PASS: Polish reader keeps same DOM and scroll between pages; one-tap narration follows page turns, stops, and returns to library.');
