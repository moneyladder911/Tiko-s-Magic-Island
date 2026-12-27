'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const menu=$('pl-menu'),nav=$('pl-nav-links');
 menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Zamknij ✕':'Menu ☰';nav.classList.toggle('open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
 const library=$('pl-episode-library'),player=$('pl-video-dialog');
 if(library&&player){
  let lastCover;
  const filters=[...document.querySelectorAll('[data-pl-category]')];
  filters.forEach(b=>b.onclick=()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));library.querySelectorAll('[data-episode-category]').forEach(card=>card.hidden=b.dataset.plCategory!=='all'&&card.dataset.episodeCategory!==b.dataset.plCategory)});
  library.querySelectorAll('[data-video]').forEach(b=>b.onclick=()=>{lastCover=b;const video=$('pl-video-player');video.src='/episode-'+b.dataset.video+'.mp4';video.poster=b.querySelector('img').src;$('pl-video-title').textContent=b.dataset.title;$('pl-video-description').textContent=b.dataset.desc;const activity=$('pl-video-game');activity.hidden=!b.dataset.gameHref;if(b.dataset.gameHref)activity.href=b.dataset.gameHref;$('pl-video-status').hidden=true;player.showModal();$('pl-video-close').focus();video.play().catch(()=>{})});
  $('pl-video-close').onclick=()=>player.close();
  $('pl-video-player').addEventListener('error',()=>{$('pl-video-status').hidden=false});
  player.addEventListener('close',()=>{const v=$('pl-video-player');v.pause();v.removeAttribute('src');v.load();lastCover?.focus()});
  const requestedEpisode=new URLSearchParams(window.location?.search||'').get('episode');
  if(requestedEpisode&&/^\d+$/.test(requestedEpisode)){const cover=library.querySelector('[data-video="'+requestedEpisode+'"]');if(cover)cover.click()}

 }
 const source=$('pl-data'),data=source?JSON.parse(source.textContent):null;
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const shapes={circle:'Koło',square:'Kwadrat',triangle:'Trójkąt',heart:'Serce',star:'Gwiazda'};
 const colors={czerwony:'#e35550',niebieski:'#2489de',żółty:'#ffc640',zielony:'#4eae69',różowy:'#ed7db1',fioletowy:'#9769d9'};
 const label=option=>option.startsWith('size:')?'Bąbelek '+option.slice(5):option.startsWith('shape:')?shapes[option.slice(6)]:option.startsWith('color:')?option.slice(6):option;
 function artwork(option){if(option.startsWith('size:')){const n=Number(option.slice(5));return '<span class="pl-size-bubble" style="width:'+n+'px;height:'+n+'px" aria-hidden="true"></span>'}if(option.startsWith('shape:'))return '<span class="pl-shape shape-'+esc(option.slice(6))+'" aria-hidden="true"></span>';if(option.startsWith('color:'))return '<span class="pl-color" style="--swatch:'+colors[option.slice(6)]+'" aria-hidden="true"></span>';return esc(option)}
 function episodeChoiceArt(episode,tile){if(episode===15){return '<span class="episode-choice-art coconut-art concept-'+tile+'" aria-hidden="true">'+(tile===4?'🥥🥥🥥<br>🥥🥥🥥':'<span>🥥</span>')+'</span>'}return '<span class="episode-choice-art" aria-hidden="true" style="background-image:url(/challenge-'+episode+'.webp);background-position:'+tile*25+'% center"></span>'}
 let g=0,step=0,solved=false,fruitHidden=false,done=new Set(),tapCount=0,level=-1;
 const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 function syncActivity(root,other,query){if(!window.history?.replaceState)return;window.history.replaceState(null,'',root+query);document.querySelectorAll?.('.pl-language').forEach(a=>a.href=other+query)}
 const stage=$('pl-game'),list=$('pl-game-list'),save=$('pl-save-progress');
 const progressKey='tiko-magic-island-progress-v7';let saveEnabled=false;
 function readProgress(){try{const value=JSON.parse(window.localStorage?.getItem(progressKey)||'null');return value?.version===1&&value.enabled===true?value:null}catch{return null}}
 function storeProgress(){if(!saveEnabled)return;try{const old=readProgress()||{version:1,enabled:true,games:[],quests:[],positions:{}};old.games=[...new Set([...(Array.isArray(old.games)?old.games.filter(i=>Number.isInteger(i)&&i>=0&&i<data.length):[]),...Array.from(done,i=>data[i].id)])];window.localStorage.setItem(progressKey,JSON.stringify(old))}catch{saveEnabled=false;if(save)save.checked=false}}
 function displayProgress(){if($('pl-game-progress'))$('pl-game-progress').textContent=done.size+' z '+data.length+' ukończonych gier';if($('pl-save-status'))$('pl-save-status').textContent=saveEnabled?'Postępy zapisują się tylko na tym urządzeniu.':'Postępy pozostają w tej wizycie.';const stickers=$('pl-learning-stickers');if(stickers)stickers.innerHTML=[[8,'Tęczowe wzory',7],[14,'Alfabet',11],[23,'Owocowy detektyw',12],[24,'Magiczny klucz',13],[27,'Morscy przyjaciele',14],[28,'Kokosowy detektyw',15],[29,'Dzikie koty',17],[30,'Pojazdy oceaniczne',18],[31,'Muzyk dżungli',19],[32,'Czarodziej pogody',20]].map(([id,name,episode])=>{const i=data.findIndex(x=>x.id===id);return '<article class="pl-card pl-sticker"><img src="/episode-'+episode+'.webp" alt="" loading="lazy"><div><h3>'+name+'</h3><p>'+(done.has(i)?'Zdobyta! ⭐':'Ukończ wyzwanie')+'</p><button class="pl-button secondary" data-sticker-game="'+i+'">Zagraj →</button></div></article>'}).join('');stickers?.querySelectorAll('[data-sticker-game]').forEach(b=>b.onclick=()=>selectGame(Number(b.dataset.stickerGame),true))}
 if(stage&&save){const saved=readProgress();saveEnabled=Boolean(saved);save.checked=saveEnabled;if(Array.isArray(saved?.games))saved.games.forEach(id=>{const i=data.findIndex(x=>x.id===id);if(i>=0)done.add(i)});save.onchange=()=>{saveEnabled=save.checked;if(saveEnabled)storeProgress();else try{window.localStorage?.removeItem(progressKey)}catch{}displayProgress()}}

 function selectGame(i,focus=false){if(!data[i])return;window.IslandNarrator?.stop();g=i;step=0;solved=false;fruitHidden=false;tapCount=0;if(level!==-1&&data[i].level!==level)level=data[i].level;renderGame();syncActivity('/pl/gry/','/play/','?game='+data[g].slug);if(focus){const selected=list.querySelectorAll('[data-game]')[g];if(selected&&selected.offsetTop!==undefined)list.scrollTop=Math.max(0,list.scrollTop+selected.getBoundingClientRect().top-list.getBoundingClientRect().top-(list.clientHeight-selected.offsetHeight)/2);stage.querySelector('h2').focus({preventScroll:true});if(innerWidth<701)stage.scrollIntoView({block:'start',behavior:'instant'})}}
 function renderGame(){
  const game=data[g];displayProgress();list.querySelectorAll('[data-game]').forEach((b,i)=>{b.hidden=level!==-1&&data[i].level!==level;b.classList.toggle('active',i===g);b.setAttribute('aria-pressed',String(i===g));b.querySelector('b').textContent=done.has(i)?'✓':'→'});
  document.querySelectorAll?.('[data-pl-level]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.plLevel)===level)));
  const header='<header class="pl-game-top" style="--tint:'+game.color+'"><img src="/'+game.friend+'.webp" alt=""><div><h2 tabindex="-1">'+game.name+'</h2><small>'+game.desc+'</small></div>'+(game.episode?'<a class="pl-button secondary pl-return-episode" href="/pl/filmy/?episode='+game.episode+'">Obejrzyj film ▶</a>':'')+'</header>';
  if(step===game.rounds.length){done.add(g);storeProgress();displayProgress();list.querySelector('[data-game="'+g+'"] b').textContent='✓';stage.innerHTML=header+'<div class="pl-game-body"><h3>Brawo!</h3><p class="pl-visual" aria-label="Gwiazdy">⭐ ⭐ ⭐ ⭐ ⭐</p><p>Udało Ci się rozwiązać wszystkie zagadki!</p><button class="pl-button" id="pl-replay">Zagraj jeszcze raz</button> <button class="pl-button secondary" id="pl-next-game">Następna gra →</button></div>';$('pl-replay').onclick=()=>selectGame(g);$('pl-next-game').onclick=()=>selectGame((g+1)%data.length,true);return}
  const q=game.rounds[step],fruit=q.kind==='fruit',door=q.kind==='door',quantity=q.kind==='quantity',tap=q.kind==='tap',listen=q.kind==='listen',picture=q.kind==='episode-choice';
  const prompt=fruit&&!fruitHidden?(q.prompt.includes('obrazek')?'Zapamiętaj obrazki!':'Zapamiętaj owoce!'):q.prompt;
  const visual=picture?'<button class="pl-button secondary" id="pl-picture-hear">🔊 Posłuchaj pytania</button>':fruit?'<div class="pl-challenge-fruits">'+q.fruits.map((f,i)=>'<span class="pl-fruit'+(fruitHidden&&i===q.removed?' empty':'')+'" role="img" aria-label="'+(fruitHidden&&i===q.removed?'Puste miejsce':esc(q.options.find(o=>o.startsWith(f))||f))+'">'+(fruitHidden&&i===q.removed?'?':f)+'</span>').join('')+'</div><button class="pl-button secondary" id="pl-hide-fruit">'+(fruitHidden?'Zobacz jeszcze raz':'Już pamiętam!')+'</button>':door?'<div class="pl-door-key" role="img" aria-label="Klucz: '+esc(label(q.visual))+'">'+artwork(q.visual)+'<span class="pl-key-handle"></span></div>':quantity?'<div class="pl-quantity">'+q.counts.map((n,i)=>'<div class="pl-basket" role="img" aria-label="'+(i===0?'Po lewej: ':'Po prawej: ')+n+'">'+Array.from({length:n},()=>'<span aria-hidden="true">'+q.emoji+'</span>').join('')+'</div>').join('')+'</div>':tap?'<div class="pl-tap-field'+(game.friend==='forest'?' forest':'')+'">'+Array.from({length:q.count},(_,i)=>'<button class="pl-tap" data-tap="'+i+'" aria-label="Dotknij element '+(i+1)+'">'+q.emoji+'</button>').join('')+'</div><span id="pl-tap-count">0 / '+q.count+'</span>':listen?'<div class="pl-actions" style="justify-content:center"><button class="pl-button" id="pl-hear">🔊 Posłuchaj</button><button class="pl-button secondary" id="pl-show-word">Pokaż słowo</button></div>':q.visual.startsWith('color:')?artwork(q.visual):esc(q.visual);
  const order=q.options.map((o,i)=>[o,i]);const options=tap||(fruit&&!fruitHidden)?'':(quantity?order:mix(order)).map(([o,i])=>'<button class="pl-option'+(door?' pl-magic-door':picture?' pl-episode-answer':'')+'" data-answer="'+i+'" aria-label="'+esc(label(o))+'">'+(picture?episodeChoiceArt(q.episode,q.tiles[i]):artwork(o))+(door?'<span class="pl-door-knob" aria-hidden="true"></span>':'')+'</button>').join('');
  stage.innerHTML=header+'<div class="pl-game-body"><div class="pl-progress"><span>Zadanie '+(step+1)+' z '+game.rounds.length+'</span><progress max="'+game.rounds.length+'" value="'+step+'" aria-label="Postępy"></progress></div><h3 id="pl-question" tabindex="-1">'+esc(prompt)+'</h3><div class="pl-visual">'+visual+'</div><div class="pl-options">'+options+'</div><div id="pl-feedback" class="pl-feedback" role="status" aria-live="polite"></div><button id="pl-next" class="pl-button" hidden>'+(step===game.rounds.length-1?'Zakończ →':'Następne zadanie →')+'</button></div>';
  if(picture)$('pl-picture-hear').onclick=()=>{window.IslandNarrator?.speak(q.prompt,'pl',message=>{if(message&&$('pl-feedback'))$('pl-feedback').textContent=message})};
  if(listen){$('pl-hear').onclick=()=>{window.IslandNarrator?.speak(q.word,'en',message=>{if(message)$('pl-feedback').textContent=message})};$('pl-show-word').onclick=()=>{$('pl-show-word').textContent=q.word}}
  if(tap)stage.querySelectorAll('[data-tap]').forEach(b=>b.onclick=()=>{if(solved||b.disabled)return;b.disabled=true;b.classList.add('popped');tapCount++;$('pl-tap-count').textContent=tapCount+' / '+q.count;stage.querySelector('progress').value=step+tapCount/q.count;if(tapCount===q.count){solved=true;$('pl-feedback').textContent='Brawo! Wszystkie '+q.count+'! ⭐';$('pl-next').hidden=false;$('pl-next').focus()}});
  if(fruit)$('pl-hide-fruit').onclick=()=>{if(solved)return;fruitHidden=!fruitHidden;renderGame();$('pl-question').focus({preventScroll:true})};
  stage.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(solved||(fruit&&!fruitHidden))return;const correct=Number(b.dataset.answer)===q.answer;stage.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('incorrect'));if(!correct){b.classList.add('incorrect');$('pl-feedback').textContent='Spróbuj jeszcze raz. Dasz radę!';return}solved=true;b.classList.add('correct');stage.querySelector('progress').value=step+1;stage.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true);if(fruit)$('pl-hide-fruit').disabled=true;$('pl-feedback').textContent=q.explanation||(quantity?'Brawo! Po lewej: '+q.counts[0]+', po prawej: '+q.counts[1]+'.':'Świetnie! '+label(q.options[q.answer])+'! ⭐');$('pl-next').hidden=false;$('pl-next').focus()});
  $('pl-next').onclick=()=>{if(!solved)return;window.IslandNarrator?.stop();step++;solved=false;fruitHidden=false;tapCount=0;renderGame();(stage.querySelector('#pl-question')||stage.querySelector('h3')).focus?.()};
 }
 if(stage&&list){const today=new Date(),dailyIds=[0,6,8,9,14,15,18,23,24,25,26,27,28,29,30,31,32],dailyId=dailyIds[(today.getFullYear()*372+(today.getMonth()+1)*31+today.getDate())%dailyIds.length],daily=data.findIndex(x=>x.id===dailyId);if($('pl-daily')&&daily>=0){$('pl-daily').innerHTML='<strong>Dzisiejsze małe wyzwanie</strong> <button class="pl-button secondary" id="pl-daily-play">'+esc(data[daily].name)+' →</button>';$('pl-daily-play').onclick=()=>selectGame(daily,true)}document.querySelectorAll?.('[data-pl-level]').forEach(b=>b.onclick=()=>{level=Number(b.dataset.plLevel);const i=data.findIndex(x=>level===-1||x.level===level);if(level!==-1&&data[g].level!==level)selectGame(i);else renderGame()});list.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>selectGame(Number(b.dataset.game),true));const requested=new URLSearchParams(window.location?.search||'').get('game');const requestedIndex=requested?data.findIndex(x=>x.slug===requested):-1;selectGame(requestedIndex>=0?requestedIndex:0)}
 let bookIndex=0,page=0,listening=false;
 const book=$('pl-book'),bookList=$('pl-book-list');
 const stopVoice=()=>{if(window.IslandNarrator)window.IslandNarrator.stop();else if('speechSynthesis' in window)window.speechSynthesis.cancel()};
 function initBook(){
  book.innerHTML='<div class="pl-story-page"><img id="pl-story-art" alt=""><div class="pl-story-text"><small id="pl-page-number" aria-live="polite"></small><h2 id="pl-story-title" tabindex="-1"></h2><p id="pl-story-body"></p><aside id="pl-story-reflection" class="pl-story-reflection" hidden><h3>Mała lekcja, wielkie znaczenie.</h3><p id="pl-story-meaning"></p><h3>Porozmawiajmy razem</h3><p id="pl-story-question"></p></aside><div class="pl-narration"><button class="pl-button secondary" id="pl-speak" aria-pressed="false">🔊 Czytaj na głos</button><select data-narration-lang="pl" id="pl-voice" aria-label="Wybierz głos narratora" hidden></select></div><p id="pl-voice-status" role="status" style="font-size:13px"></p></div></div><div class="pl-story-controls"><button id="pl-close-book" class="pl-button secondary">← Biblioteczka</button><div class="pl-actions" style="margin:0"><button class="pl-button secondary" id="pl-prev">← Wstecz</button><button class="pl-button" id="pl-next-page">Dalej →</button></div></div>';
  $('pl-prev').onclick=()=>turnBook(-1);$('pl-next-page').onclick=()=>{if(page===data[bookIndex].pages.length-1)closeBook();else turnBook(1)};
  $('pl-close-book').onclick=closeBook;$('pl-speak').onclick=()=>{if(listening){listening=false;stopVoice();$('pl-voice-status').textContent='Odtwarzanie zatrzymane.';updateListen()}else{listening=true;updateListen();readBook()}};
  window.IslandNarrator?.configure($('pl-voice'),'pl');
 }
 function updateListen(){const btn=$('pl-speak');btn.textContent=listening?'■ Zatrzymaj czytanie':'🔊 Czytaj na głos';btn.setAttribute('aria-pressed',String(listening))}
 function renderBook(){
  syncActivity('/pl/bajki/','/stories/','?book='+(bookIndex+1)+'&page='+(page+1));
  const b=data[bookIndex],[art,title,story]=b.pages[page],last=page===b.pages.length-1,img=$('pl-story-art');
  if(img.dataset.art!==art){img.src='/'+art;img.dataset.art=art}
  $('pl-page-number').textContent=b.name+' · Strona '+(page+1)+' z '+b.pages.length;
  $('pl-story-title').textContent=title;$('pl-story-body').textContent=story;$('pl-story-reflection').hidden=!last;$('pl-story-meaning').textContent=b.meaning;$('pl-story-question').textContent=b.question;
  $('pl-prev').disabled=page===0;$('pl-next-page').textContent=last?'Zakończ bajkę ✓':'Dalej →';$('pl-voice-status').textContent='';updateListen();
 }
 function turnBook(delta){const next=page+delta;if(next<0||next>=data[bookIndex].pages.length)return;stopVoice();page=next;renderBook();if(listening)readBook()}
 function readBook(){
  const b=data[bookIndex],[,title,story]=b.pages[page],body=title+'. '+story+(page===b.pages.length-1?' Mała lekcja. '+b.meaning+' Porozmawiajmy razem. '+b.question:'');
  const status=$('pl-voice-status');
  if(window.IslandNarrator){const ok=window.IslandNarrator.playPage('pl',bookIndex+1,page+1,body,m=>{status.textContent=m});if(ok)return}
  else status.textContent='Czytanie na głos jest teraz niedostępne.';
  listening=false;updateListen();
 }
 function closeBook(){syncActivity('/pl/bajki/','/stories/','');listening=false;stopVoice();book.hidden=true;bookList.hidden=false;bookList.querySelector('[data-book="'+bookIndex+'"]').focus()}
 function openPLBook(i,p=0){if(!data[i])return;bookIndex=i;page=Number.isInteger(p)&&p>=0&&p<data[i].pages.length?p:0;listening=false;stopVoice();book.hidden=false;bookList.hidden=true;initBook();renderBook();book.scrollIntoView({block:'start',behavior:'instant'});$('pl-story-title').focus({preventScroll:true})}
 if(book&&bookList){bookList.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>openPLBook(Number(b.dataset.book)));const query=new URLSearchParams(window.location?.search||'');const selected=query.get('book');if(selected&&Number(selected)>=1&&Number(selected)<=data.length)openPLBook(Number(selected)-1,Number(query.get('page')||1)-1)}
 $('pl-print')?.addEventListener('click',()=>window.print());
 const canvas=$('pl-canvas');
 if(canvas){
  const ctx=canvas.getContext('2d');const palette=$('pl-palette');let selected='#183d39',drawing=false,kx=500,ky=350;
  const paints=[['#183d39','Ciemnozielony'],['#ed645f','Czerwony'],['#f4c545','Żółty'],['#39ad75','Zielony'],['#368ce1','Niebieski'],['#f48ab9','Różowy'],['#965bc8','Fioletowy'],['#ffffff','Gumka']];
  palette.innerHTML=paints.map(([c,n],i)=>'<button class="pl-paint-color" style="--swatch:'+c+'" title="'+n+'" aria-label="'+n+'" data-paint="'+c+'" aria-pressed="'+(i===0)+'"></button>').join('');
  palette.querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=b.dataset.paint;palette.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
  const clear=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)};clear();
  const point=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]};
  function draw(x,y,move=false){ctx.strokeStyle=selected;ctx.lineWidth=Number($('pl-size').value);ctx.lineCap='round';ctx.lineJoin='round';if(move){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y+.1)}else ctx.lineTo(x,y);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y)}
  canvas.addEventListener('pointerdown',e=>{drawing=true;canvas.setPointerCapture(e.pointerId);draw(...point(e),true)});
  canvas.addEventListener('pointermove',e=>{if(drawing)draw(...point(e))});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>canvas.addEventListener(n,()=>{drawing=false;ctx.beginPath()}));
  canvas.tabIndex=0;canvas.addEventListener('keydown',e=>{const moves={ArrowUp:[0,-20],ArrowDown:[0,20],ArrowRight:[20,0],ArrowLeft:[-20,0]};if(moves[e.key]){e.preventDefault();const [dx,dy]=moves[e.key];kx=Math.max(0,Math.min(canvas.width,kx+dx));ky=Math.max(0,Math.min(canvas.height,ky+dy));draw(kx,ky,true)}else if(e.key===' '){e.preventDefault();draw(kx,ky,true)}});
  $('pl-clear').onclick=()=>{if(confirm('Czy chcesz wyczyścić cały rysunek?'))clear()};
  $('pl-download').onclick=()=>{const a=document.createElement('a');a.download='moja-magiczna-wyspa.png';a.href=canvas.toDataURL('image/png');a.click()};
 }
 window.addEventListener('pagehide',stopVoice);

})();
