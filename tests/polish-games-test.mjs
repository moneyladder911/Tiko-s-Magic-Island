// DOM-light regression tests for the Polish game player (no browser dependencies).
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {gamesPL} from '../polish-data.mjs';

const noop=()=>{};
class Element{
 constructor(dataset={}){this.dataset=dataset;this.hidden=false;this.disabled=false;this.textContent='';this.value=0;this.classList={add:noop,remove:noop,toggle:noop};this.setAttribute=noop;this.focus=noop;this.scrollIntoView=noop}
}
const elements=new Map(),el=k=>{if(!elements.has(k))elements.set(k,new Element());return elements.get(k)};
const tabs=gamesPL.map((_,i)=>{const tab=new Element({game:String(i)});tab.mark=new Element();tab.querySelector=()=>tab.mark;return tab});
const list=el('pl-game-list');
list.querySelectorAll=()=>tabs;
list.querySelector=selector=>tabs[Number(selector.match(/"(\d+)"/)[1])].mark;
let answers=[],taps=[];
const stage=el('pl-game');
Object.defineProperty(stage,'innerHTML',{
 get(){return this.markup||''},
 set(html){this.markup=html;answers=[...html.matchAll(/data-answer="(\d+)"/g)].map(m=>new Element({answer:m[1]}));taps=[...html.matchAll(/data-tap="(\d+)"/g)].map(m=>new Element({tap:m[1]}));for(const id of ['pl-question','pl-feedback','pl-next','pl-hide-fruit','pl-replay','pl-next-game','pl-tap-count','pl-hear','pl-show-word','pl-picture-hear'])elements.delete(id);el('pl-next').hidden=html.includes('id="pl-next" hidden')}
});
stage.querySelectorAll=selector=>selector==='[data-tap]'?taps:answers;
stage.querySelector=selector=>el(selector);
el('pl-data').textContent=JSON.stringify(gamesPL);
vm.runInNewContext(fs.readFileSync('polish.js','utf8'),{
 window:{addEventListener:noop,location:{search:'?game=magic-doors'}},
 document:{getElementById:k=>['pl-game','pl-game-list','pl-data','pl-question','pl-feedback','pl-next','pl-hide-fruit','pl-replay','pl-next-game','pl-tap-count','pl-hear','pl-show-word','pl-picture-hear'].includes(k)?el(k):null,addEventListener:noop},URLSearchParams,innerWidth:390,
});
assert(stage.innerHTML.includes('Magiczne drzwi Lulu'),'deep link selects door game');
let count=0;
for(let i=0;i<gamesPL.length;i++){
 tabs[i].onclick();
 const game=gamesPL[i];
 for(const q of game.rounds){
  count++;
  if(q.kind==='fruit'){
   assert(stage.innerHTML.includes(q.prompt.includes('obrazek')?'Zapamiętaj obrazki!':'Zapamiętaj owoce!'));
   assert.equal(answers.length,0);
   el('pl-hide-fruit').onclick();
   assert(stage.innerHTML.includes('pl-fruit empty'));
   el('pl-hide-fruit').onclick();
   assert(!stage.innerHTML.includes('pl-fruit empty'));
   el('pl-hide-fruit').onclick();
  }
  assert(stage.innerHTML.includes(q.prompt));
  if(q.kind==='tap'){assert.equal(answers.length,0);assert.equal(taps.length,q.count);for(const tap of taps)tap.onclick();assert.equal(el('pl-next').hidden,false);el('pl-next').onclick();continue}
  assert.equal(answers.length,q.options.length);
  if(q.kind==="episode-choice"){assert(stage.innerHTML.includes("pl-episode-answer"));assert(stage.innerHTML.includes("/pl/filmy/?episode="+q.episode));assert(stage.innerHTML.includes(q.episode===15?"coconut-art":"/challenge-"+q.episode+".webp"));}
  answers.find(b=>Number(b.dataset.answer)!==q.answer).onclick();
  assert(el('pl-feedback').textContent.includes('Spróbuj jeszcze raz'));
  answers.find(b=>Number(b.dataset.answer)===q.answer).onclick();
  assert(!el('pl-next').hidden);
  assert(answers.every(b=>b.disabled));
  if(q.kind==='fruit')assert(el('pl-hide-fruit').disabled);
  el('pl-next').onclick();
 }
 assert(stage.innerHTML.includes('Brawo!'));
 assert.equal(tabs[i].mark.textContent,'✓');
}
console.log('PASS: '+gamesPL.length+' Polish games / '+count+' rounds, wrong/correct responses, fruit hide/peek, completion, direct shape-door link (mocked DOM).');
