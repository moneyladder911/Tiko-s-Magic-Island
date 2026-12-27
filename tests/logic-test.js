const fs=require('fs'),vm=require('vm'),assert=require('assert');
const file=process.argv[2]||'index.html';
const s=fs.readFileSync(file,'utf8');
const code=s.match(/<script>([\s\S]*?)<\/script>/)[1];
const nothing=()=>{};
const canvasCtx=new Proxy({isPointInPath:()=>true,drawImage:nothing},{get:(obj,k)=>obj[k]||nothing,set:(obj,k,v)=>(obj[k]=v,true)});
class FakePath {ellipse(){} moveTo(){} lineTo(){} closePath(){} bezierCurveTo(){} quadraticCurveTo(){}}
class E{
 constructor(){this._html='';this.textContent='';this.hidden=true;this.style={setProperty:nothing};this.disabled=false;this.classList={add:nothing,remove:nothing,toggle:nothing};this.attributes={};this.complete=true;this.naturalWidth=512;this.naturalHeight=512;this.dataset={};this.width=600;this.height=500}
 set innerHTML(h){this._html=h;if(h.includes('id="next-btn"')){get('next-btn').hidden=true;get('feedback').textContent=''}if(h.includes('id="quest-next"')){get('quest-next').hidden=true;get('quest-feedback').textContent=''}}
 get innerHTML(){return this._html}
 addEventListener(){}setAttribute(k,v){this.attributes[k]=v}getAttribute(k){return this.attributes[k]||null}removeAttribute(k){delete this.attributes[k]}querySelector(name){return get(name)}querySelectorAll(){return []}focus(){}showModal(){this.open=true}close(){this.open=false}scrollIntoView(){}append(){}appendChild(){}remove(){}click(){}getContext(){return canvasCtx}toDataURL(){return 'data:image/png;base64,abcd'}getBoundingClientRect(){return {left:0,top:0,width:600,height:500}}
}
const elements=new Map(),get=k=>{if(!elements.has(k))elements.set(k,new E());return elements.get(k)};
const storage=new Map();const ctx=vm.createContext({console,document:{getElementById:get,createElement:()=>new E(),body:new E(),querySelectorAll:()=>[],addEventListener:nothing},window:{print:nothing,addEventListener:nothing,confirm:()=>true,scrollTo:nothing},navigator:{onLine:true},location:{protocol:'file:',pathname:'/',hash:''},history:{scrollRestoration:'auto',pushState:nothing,replaceState:nothing},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},fetch:async()=>({ok:false}),Path2D:FakePath,SpeechSynthesisUtterance:function(){},setTimeout:(fn)=>fn(),matchMedia:()=>({matches:false})});
vm.runInContext(code,ctx);const test=code=>vm.runInContext(code,ctx);ctx.btn=new E();
const games=JSON.parse(test('JSON.stringify(games.map((g,i)=>({name:g.name,questions:questions[i],group:gameGroup[i]})))'));
assert.equal(games.length,33);
let rounds=0;
for(let g=0;g<games.length;g++){
 test('selectGame('+g+')');
 for(let r=0;r<games[g].questions.length;r++){
  rounds++;const q=games[g].questions[r];
  if(q.type==='fruit-memory'){
   assert(get('game-stage').innerHTML.includes('Remember the fruits!'));
   assert(!get('game-stage').innerHTML.includes('challenge-fruit empty'));
   test('checkAnswer(btn,'+JSON.stringify(q.correct)+')');assert(!test('solved'));
   test('toggleFruitMemory()');assert(get('game-stage').innerHTML.includes('challenge-fruit empty'));
   test('toggleFruitMemory()');assert(!get('game-stage').innerHTML.includes('challenge-fruit empty'));
   test('toggleFruitMemory()');assert(test('fruitHidden'));
  }
  assert(get('game-stage').innerHTML.includes(q.question),'question missing '+g);
  assert(get('next-btn').hidden);
  if(['count','train','add','word','shape','color','quiz','listen','size','fruit-memory','door-match','quantity'].includes(q.type)){
   const val=q.type==='count'||q.type==='train'?q.n:q.type==='add'?q.a+q.b:q.correct??q.answer;
   test('checkAnswer(btn,"WRONG")');assert(get('feedback').textContent.includes('Try another'),'wrong answer '+g);
   test('checkAnswer(btn,'+JSON.stringify(String(val))+')')
  }else if(q.type==='bubble'){for(let i=0;i<q.n;i++){ctx.b=new E();test('popBubble(b)')}}
  else if(q.type==='forest'){for(let i=0;i<3;i++){ctx.b=new E();test('findGem(b)')}}
  else if(q.type==='memory'){const deck=JSON.parse(test('JSON.stringify(memoryDeck)'));for(let n=0;n<4;n++){for(const i of deck.map((v,i)=>v===n?i:-1).filter(i=>i>=0))test('flipMemory('+i+')')}}
  else if(q.type==='rhythm'){test('playRhythm()');for(const n of q.seq)test('tapRhythm('+n+')')}
  else if(q.type==='clean'){const wrong=q.items.findIndex((_,i)=>!q.trash.includes(i));ctx.b=new E();test('cleanOcean(b,'+wrong+')');assert(get('feedback').textContent.includes('belongs'));for(const i of q.trash){ctx.b=new E();test('cleanOcean(b,'+i+')')}}
  else throw new Error('unknown type '+q.type);
  assert(!get('next-btn').hidden,'not solved '+g+' round '+r+' '+q.type);test('advance()')
 }
 assert(test('allDone.has('+g+')'),'game not completed '+g);
}
assert.equal(get('treasure-count').textContent,'4 / 4 found');assert.equal(test('allDone.size'),33);assert.deepEqual(games.slice(23,27).map(g=>g.name),['Tico’s Missing Fruit','Lulu’s Magic Doors','Bubble’s Ocean Groups','Where Do Animals Live?']);
for(let i=0;i<6;i++){test('showPlace('+i+')');assert(get('detail').innerHTML.includes('modal-actions'))}
for(const id of [1,2,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]){test('watchEpisode('+id+')');assert(get('detail').innerHTML.includes('<video'))}
assert.equal(test('friends[3].role'),'The ocean detective');assert.deepEqual(JSON.parse(test('JSON.stringify(friends.map(f=>f.color))')),['#e8faf3','#fff4d9','#fff0f7','#eaf5ff']);
assert.equal(test('episodeList[0].id'),20);assert.equal(test('episodeGame[12]'),23);assert.equal(test('episodeGame[13]'),24);
for(let i=0;i<4;i++){test('openBook('+i+')');assert(get('story-page-number').textContent.includes('Page 1'));const readerMarkup=get('story-reader').innerHTML;test('turnPage(1)');assert(get('story-page-number').textContent.includes('Page 2'));for(let p=3;p<=6;p++){test('turnPage(1)');assert(get('story-page-number').textContent.includes('Page '+p+' of 6'));assert.equal(get('story-reader').innerHTML,readerMarkup)}assert(!get('story-reflection').hidden);assert(get('story-question').textContent);assert(get('story-next').textContent.includes('Finish story'));test('turnPage(-1)');assert(get('story-page-number').textContent.includes('Page 5 of 6'));assert(get('story-reflection').hidden);test('closeBook()');assert(get('story-reader').hidden)}
let narrated=[];ctx.window.IslandNarrator={configure:nothing,stop:nothing,playPage:(lang,b,p)=>{narrated.push([lang,b,p]);return true}};test('openBook(0);toggleStoryNarration();turnPage(1);turnPage(1);toggleStoryNarration();turnPage(1)');assert.deepEqual(narrated,[['en',1,1],['en',1,2],['en',1,3]]);test('closeBook()');delete ctx.window.IslandNarrator;

test('selectCreative(0)');for(let i=0;i<4;i++){test('chooseDrawing('+i+')');assert(test('artRegions.length')>=4);test('choosePaint("#ed6262");fillArt(0)');assert.equal(test('artFills[0]'),'#ed6262');test('clearArt()');assert.equal(test('Object.keys(artFills).length'),0)}
test('selectCreative(1);choosePuzzle(2)');test('puzzleTiles=[1,0,2,3,4,5,6,7,8];swapTile(0);swapTile(1)');assert(get('puzzle-message').textContent.includes('completed'));
test('selectCreative(2);chooseDress(3);chooseAccessory(2);chooseDressColor(1)');assert(get('creative-panel').innerHTML.includes('🎀'));test('saveDress()');
test('selectCreative(3);playNote(3);playMelody(0);stopMusic()');test('selectCreative(4)');assert(get('creative-panel').innerHTML.includes('All four friends'));
for(let i=0;i<4;i++){test('printWorksheet('+i+')');assert(get('print-sheet').innerHTML.includes('Little adventurer'))}
console.log('PASS: '+games.length+' games, '+rounds+' rounds, 4 rewards, map dialogs, eleven video dialogs, 4 stories, coloring, puzzle, dress-up, music, wallpapers, 4 printable sheets. Mocked DOM logic only.');
console.log(games.map((g,i)=>i+': '+g.name).join('\n'));

assert.equal(test('questData.length'),4);
for(let i=0;i<4;i++){
 test('openQuest('+i+')');assert(test('questStep')===0);
 const steps=JSON.parse(test('JSON.stringify(questData['+i+'].steps)'));
 for(let j=0;j<steps.length;j++){
  ctx.qbtn=new E();test('answerQuest(qbtn,'+((steps[j].answer+1)%steps[j].options.length)+')');
  assert(get('quest-feedback').textContent.includes('Try another'));
  test('answerQuest(qbtn,'+steps[j].answer+')');assert(!get('quest-next').hidden);
  test('nextQuest()');
 }
 assert(test('questFinished'));assert(test('completedQuests.has(questData['+i+'].id)'));
}
assert.equal(test('completedQuests.size'),4);
assert(get('passport-stats').innerHTML.includes('4/4'));
test('setProgressPreference(true)');assert(storage.has('tiko-magic-island-progress-v7'));
test('allDone.clear();earned.clear();completedQuests.clear();restoreProgress()');
assert.equal(test('allDone.size'),33);assert.equal(test('completedQuests.size'),4);assert.equal(test('earned.size'),4);
test('resetIslandProgress()');assert.equal(test('allDone.size'),0);assert.equal(test('completedQuests.size'),0);
test('openQuest(2);answerQuest(qbtn,1);nextQuest()');
assert.equal(test('questPositions.garden'),1);
test('delete questPositions.garden;restoreProgress();openQuest(2)');
assert.equal(test('questStep'),1);
test('setProgressPreference(false)');assert(!storage.has('tiko-magic-island-progress-v7'));
test('filterEpisodes("Comedy")');assert(get('episode-cards').innerHTML.includes('watchEpisode(5)'));assert(get('episode-cards').innerHTML.includes('watchEpisode(9)'));assert(!get('episode-cards').innerHTML.includes('watchEpisode(8)'));
console.log('PASS: all 4 quests/12 correct and incorrect answers, passport badges, opt-in, persistence, partial quest resume, reset, and episode filter.');

assert.equal(test('routeDefs.length'),17);
assert.equal(test('routeFromURL("/watch/","")'),'watch');
assert.equal(test('routeFromURL("/play/index.html","")'),'play');
assert.equal(test('routeFromURL("/","#learn")'),'play');
assert.equal(test('routeFromURL("/","#quests")'),'adventures');
for(const id of ['home','friends','island','watch','adventures','play','passport','stories','create','about','parents','entertainment','academy','educators','studios','partners','race']){
 test('showRoute('+JSON.stringify(id)+')');
 const panels=JSON.parse(test('JSON.stringify(routeDefs)'));
 for(const panel of panels)assert.equal(get(panel.panel).hidden,panel.id!==id, panel.id);
}
test('watchEpisode(8)');assert(get('detail').innerHTML.includes('goGame(24)'));test('goGame(24)');assert.equal(test('game'),24);test('showRoute("watch");openQuest(2)');assert.equal(test('activeRoute'),'adventures');
test('goGame(0)');assert.equal(test('activeRoute'),'play');
test('openBook(2)');assert.equal(test('activeRoute'),'stories');
test('watchEpisode(9)');assert.equal(test('activeRoute'),'watch');
console.log('PASS: 17 exclusive page views, direct and legacy route resolution, video-to-quest, island-to-game and story navigation.');

assert.equal(test('routeFromURL("/learn/","")'),'academy');
assert.equal(test('routeFromURL("/studios/","")'),'studios');
assert(get('learning-paths').innerHTML.includes('Numbers & patterns'));
assert(get('learning-paths').innerHTML.includes('First English words'));
for(let i=0;i<3;i++){test('printLesson('+i+')');assert(get('print-sheet').innerHTML.includes('Educator mini lesson'))}
test('showRoute("studios");openStudioReel(8)');assert.equal(test('activeRoute'),'studios');assert(get('detail').innerHTML.includes('episode-8.mp4'));test('modal.close()');
test('showRoute("partners")');get('project-company').value='Example preschool';get('project-goal').value='Early learning materials';get('project-type').value='Education collaboration';get('project-timeline').value='February';get('project-adult').checked=true;
test('preparePartnerBrief({preventDefault(){}})');assert(get('brief-message').value.includes('Example preschool'));assert(get('brief-message').value.includes('Early learning materials'));assert(!get('brief-result').hidden);
test('showRoute("home")');assert(get('brief-result').hidden);assert.equal(get('brief-message').value,'');
test('showRoute("race")');for(let racer=0;racer<4;racer++){test('chooseRacer('+racer+')');assert(get('racer-options').innerHTML.includes('race-'+['tico','momo','lulu','bubble'][racer]+'.webp'))}
for(let course=0;course<3;course++){
 test('resetRace();chooseRaceCourse('+course+');startRace()');
 const gates=JSON.parse(test('JSON.stringify(raceCourses['+course+'].questions)'));
 assert.equal(gates.length,5);
 for(let step=0;step<gates.length;step++){
  const gate=gates[step],correct=gate.options.indexOf(gate.answer);assert(correct>=0);
  test('chooseRaceGate(btn,'+((correct+1)%3)+')');assert(!test('raceSolved'));assert(get('race-feedback').textContent.includes('Try another'));
  test('chooseRaceGate(btn,'+correct+')');assert(test('raceSolved'));assert(!get('race-next').hidden);test('nextRaceGate()')
 }
 assert(!get('race-finish').hidden);assert.equal(test('raceStep'),5);
}
console.log('PASS: learning paths, 3 printable mini lessons, studio portfolio playback, locally generated inquiry brief, 4 racers and 15 race gates.');

assert.equal(test('gameSlugs.length'),33);assert.equal(test('new Set(gameSlugs).size'),33);assert.equal(test('gameLevels.length'),33);
test('goGame(14)');assert.equal(test('game'),14);assert(get('game-stage').innerHTML.includes('Find the letter A.'));
test('browseGames();filterLevel(2)');assert(get('game-session').hidden);assert(!get('game-library').hidden);assert.equal(test('game'),14);const visibleIds=[...get('game-list').innerHTML.matchAll(/data-game-id="(\d+)"/g)].map(m=>Number(m[1]));assert(visibleIds.length>0);assert(visibleIds.every(i=>test('gameLevels['+i+']')===2));test('filterLevel(-1)');assert.equal([...get('game-list').innerHTML.matchAll(/data-game-id=/g)].length,33);assert(get('game-list').innerHTML.includes('data-game-id="32"'));
test('watchEpisode(11)');assert(get('detail').innerHTML.includes('goGame(14)'));test('watchEpisode(10)');assert(get('detail').innerHTML.includes('/race/'));assert(get('episode-stickers').innerHTML.includes('Fruit detective'));
console.log('PASS: 33 stable game slugs, skill filters, episode-to-Alphabet and Grand Prix links, learning challenge stickers.');

for(const [id,gameId] of [[14,27],[15,28],[17,29],[18,30],[19,31],[20,32]]){
 test('watchEpisode('+id+')');assert(get('detail').innerHTML.includes('goGame('+gameId+')'));
 test('goGame('+gameId+')');assert.equal(test('game'),gameId);assert.equal(games[gameId].questions.length,5);
 assert(get('game-stage').innerHTML.includes('episode-answer'));assert(get('game-stage').innerHTML.includes('watchEpisode('+id+')'));assert(get('game-stage').innerHTML.includes(id===15?'coconut-art':'/challenge-'+id+'.webp'));
}
test('watchEpisode(16)');assert(!get('detail').innerHTML.includes('Play the challenge'));test('modal.close()');
console.log('PASS: all seven new videos, six direct picture-game links, Christmas entertainment only.');
test('showRoute("play");browseGames()');assert(!get('game-library').hidden&&get('game-session').hidden);
assert.deepEqual([...get('game-list').innerHTML.matchAll(/data-game-id="(\d+)"/g)].map(m=>Number(m[1])),JSON.parse(test('JSON.stringify(gameCardOrder)')));
assert.equal([...get('game-list').innerHTML.matchAll(/class="game-topic"/g)].length,33);
test('selectGame(32,true)');assert(get('game-library').hidden&&!get('game-session').hidden);assert(get('game-stage').innerHTML.includes('watchEpisode(20)'));
test('browseGames(true)');assert(!get('game-library').hidden&&get('game-session').hidden);
test('allDone.add(32);renderPassport()');assert(get('character-badges').innerHTML.includes('Badge earned!'));test('games.forEach((_,i)=>allDone.add(i));renderPassport()');assert(get('character-badges').innerHTML.includes('Master explorer!'));
const learningEpisodeIds=JSON.parse(test('JSON.stringify(episodeList.filter(e=>e.tag==="Learning").map(e=>e.id))'));
for(const id of learningEpisodeIds){test('watchEpisode('+id+')');assert(get('detail').innerHTML.includes('Play the challenge'))}
assert(get('home-lesson').innerHTML.includes('Tico’s Magic Weather'));assert(get('home-lesson').innerHTML.includes('goGame(32)'));
console.log('PASS: picture library, newest challenges first, focused game player, four character badges and every learning episode linked.');
