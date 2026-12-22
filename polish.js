'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const menu=$('pl-menu'),nav=$('pl-nav-links');
 menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Zamknij ✕':'Menu ☰';nav.classList.toggle('open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
 const source=$('pl-data'),data=source?JSON.parse(source.textContent):null;
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const shapes={circle:'Koło',square:'Kwadrat',triangle:'Trójkąt',heart:'Serce',star:'Gwiazda'};
 const colors={czerwony:'#e35550',niebieski:'#2489de',żółty:'#ffc640',zielony:'#4eae69',różowy:'#ed7db1'};
 const label=option=>option.startsWith('shape:')?shapes[option.slice(6)]:option.startsWith('color:')?option.slice(6):option;
 function artwork(option){if(option.startsWith('shape:'))return '<span class="pl-shape shape-'+esc(option.slice(6))+'" aria-hidden="true"></span>';if(option.startsWith('color:'))return '<span class="pl-color" style="--swatch:'+colors[option.slice(6)]+'" aria-hidden="true"></span>';return esc(option)}
 let g=0,step=0,solved=false,done=new Set();
 const stage=$('pl-game'),list=$('pl-game-list');
 function selectGame(i,focus=false){g=i;step=0;solved=false;renderGame();if(focus){stage.querySelector('h2').focus();if(innerWidth<701)stage.scrollIntoView({block:'start',behavior:'smooth'})}}
 function renderGame(){
  const game=data[g];list.querySelectorAll('[data-game]').forEach((b,i)=>{b.classList.toggle('active',i===g);b.setAttribute('aria-pressed',String(i===g));b.querySelector('b').textContent=done.has(i)?'✓':'→'});
  const header='<header class="pl-game-top" style="--tint:'+game.color+'"><img src="/'+game.friend+'.webp" alt=""><div><h2 tabindex="-1">'+game.name+'</h2><small>'+game.desc+'</small></div></header>';
  if(step===game.rounds.length){done.add(g);list.querySelector('[data-game="'+g+'"] b').textContent='✓';stage.innerHTML=header+'<div class="pl-game-body"><h3>Brawo!</h3><p class="pl-visual" aria-label="Pięć gwiazdek">⭐ ⭐ ⭐ ⭐ ⭐</p><p>Udało Ci się rozwiązać wszystkie pięć zagadek!</p><button class="pl-button" id="pl-replay">Zagraj jeszcze raz</button> <button class="pl-button secondary" id="pl-next-game">Następna gra →</button></div>';$('pl-replay').onclick=()=>selectGame(g);$('pl-next-game').onclick=()=>selectGame((g+1)%data.length,true);return}
  const q=game.rounds[step];stage.innerHTML=header+'<div class="pl-game-body"><div class="pl-progress"><span>Zadanie '+(step+1)+' z '+game.rounds.length+'</span><progress max="'+game.rounds.length+'" value="'+step+'" aria-label="Postępy"></progress></div><h3 id="pl-question" tabindex="-1">'+esc(q.prompt)+'</h3><div class="pl-visual">'+esc(q.visual)+'</div><div class="pl-options">'+q.options.map((o,i)=>'<button class="pl-option" data-answer="'+i+'" aria-label="'+esc(label(o))+'">'+artwork(o)+'</button>').join('')+'</div><div id="pl-feedback" class="pl-feedback" role="status" aria-live="polite"></div><button id="pl-next" class="pl-button" hidden>'+(step===game.rounds.length-1?'Zakończ →':'Następne zadanie →')+'</button></div>';
  stage.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(solved)return;const correct=Number(b.dataset.answer)===q.answer;stage.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('incorrect'));if(!correct){b.classList.add('incorrect');$('pl-feedback').textContent='Spróbuj jeszcze raz. Dasz radę!';return}solved=true;b.classList.add('correct');stage.querySelector('progress').value=step+1;stage.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true);$('pl-feedback').textContent='Świetnie! '+label(q.options[q.answer])+'! ⭐';$('pl-next').hidden=false;$('pl-next').focus()});
  $('pl-next').onclick=()=>{if(!solved)return;step++;solved=false;renderGame();(stage.querySelector('#pl-question')||stage.querySelector('h3')).focus?.()};
 }
 if(stage&&list){list.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>selectGame(Number(b.dataset.game),true));selectGame(0)}
 let bookIndex=0,page=0;
 const book=$('pl-book'),bookList=$('pl-book-list');
 const stopVoice=()=>{if(window.IslandNarrator)window.IslandNarrator.stop();else if('speechSynthesis' in window)window.speechSynthesis.cancel()};
 const polishVoice=()=>('speechSynthesis' in window)?window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('pl')):null;
 function renderBook(){
  const b=data[bookIndex],[art,title,story]=b.pages[page];stopVoice();
  book.innerHTML='<div class="pl-story-page"><img src="/'+art+'" alt=""><div class="pl-story-text"><small>'+esc(b.name)+' · Strona '+(page+1)+' z '+b.pages.length+'</small><h2 tabindex="-1">'+esc(title)+'</h2><p>'+esc(story)+'</p>'+(page===b.pages.length-1?'<aside class="pl-story-reflection"><h3>Mała lekcja, wielkie znaczenie.</h3><p>'+esc(b.meaning)+'</p><h3>Porozmawiajmy razem</h3><p>'+esc(b.question)+'</p></aside>':'')+'<div class="pl-narration"><button class="pl-button secondary" id="pl-speak">🔊 Czytaj na głos</button><button class="pl-button secondary" id="pl-stop">■ Zatrzymaj</button><select data-narration-lang="pl" id="pl-voice" aria-label="Wybierz głos urządzenia" hidden></select></div><p id="pl-voice-status" role="status" style="font-size:13px"></p></div></div><div class="pl-story-controls"><button id="pl-close-book" class="pl-button secondary">← Biblioteczka</button><div class="pl-actions" style="margin:0"><button class="pl-button secondary" id="pl-prev" '+(page===0?'disabled':'')+'>← Wstecz</button><button class="pl-button" id="pl-next-page">'+(page===b.pages.length-1?'Zakończ bajkę ✓':'Dalej →')+'</button></div></div>';
  $('pl-prev').onclick=()=>{if(page>0){page--;renderBook()}};
  $('pl-next-page').onclick=()=>{if(page===b.pages.length-1)closeBook();else{page++;renderBook()}};
  $('pl-close-book').onclick=closeBook;
  $('pl-stop').onclick=()=>{stopVoice();$('pl-voice-status').textContent='Odtwarzanie zatrzymane.'};window.IslandNarrator?.configure($('pl-voice'),'pl');
  $('pl-speak').onclick=()=>{const body=title+'. '+story+(page===b.pages.length-1?' Mała lekcja. '+b.meaning+' Porozmawiajmy razem. '+b.question:'');if(window.IslandNarrator){const status=$('pl-voice-status');window.IslandNarrator.playPage('pl',bookIndex+1,page+1,body,m=>{if(status)status.textContent=m});return}const voice=polishVoice();if(!voice||!('SpeechSynthesisUtterance' in window)){$('pl-voice-status').textContent='Na tym urządzeniu nie znaleziono polskiego głosu. Możecie przeczytać bajkę razem.';return}stopVoice();const u=new SpeechSynthesisUtterance(title+'. '+story+(page===b.pages.length-1?' Mała lekcja. '+b.meaning+' Porozmawiajmy razem. '+b.question:''));u.lang='pl-PL';u.voice=voice;u.rate=.85;window.speechSynthesis.speak(u);$('pl-voice-status').textContent='Czytanie w języku polskim.';u.onend=()=>{const st=$('pl-voice-status');if(st)st.textContent=''}};book.querySelector('h2').focus({preventScroll:true});book.scrollIntoView({block:'start',behavior:'instant'})
 }
 function closeBook(){stopVoice();book.hidden=true;bookList.hidden=false;bookList.querySelector('[data-book="'+bookIndex+'"]').focus()}
 if(book&&bookList)bookList.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{bookIndex=Number(b.dataset.book);page=0;book.hidden=false;bookList.hidden=true;renderBook();book.scrollIntoView({block:'start'})});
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
