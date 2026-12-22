// Static narrated audio is preferred; the device voice is an explicitly labelled fallback.
// The build fills this list only when matching, reviewed MP3 narration files exist.
(()=>{
 const recordings={};
 let audio=null,activeUtterance=null,epoch=0,selectedVoice={};
 const langs={en:'en-US',pl:'pl-PL'};
 function messages(lang){return lang==='pl'?{fallback:'Czytanie…',recorded:'Nagranie narratora',unavailable:'Brak głosu w tym języku. Przeczytajcie bajkę razem.',error:'Nie można odtworzyć nagrania. Spróbuj ponownie.',ended:'Odtwarzanie zakończone.',stopped:'Odtwarzanie zatrzymane.'}:{fallback:'Reading…',recorded:'Recorded narrator',unavailable:'No voice for this language is available. You can read together.',error:'Audio could not play. Please try again.',ended:'Finished reading.',stopped:'Reading stopped.'}}
 const engine=()=>window.speechSynthesis;
 // Curated voices only. macOS exposes novelty/sound-effect voices as speech voices too.
 const novelty=/\b(albert|bad news|good news|bahh|bells|boing|bubbles|cellos|deranged|fred|hysterical|jester|junior|kathy|organ|ralph|trinoids|whisper|wobble|zarvox|grandma|grandpa|superstar)\b/i;
 const names={en:/\b(samantha|ava|serena|zoe|allison|susan|victoria|karen|moira|tessa|fiona|daniel|alex|tom|eddy|flo|oliver|kate|emma|siri)\b/i,pl:/\b(zosia|agnieszka|ewa|paulina|anna|marek|jacek|siri)\b/i};
 const vendor=/\b(google|microsoft|samsung|amazon|nuance|vocalizer|cereproc)\b/i;
 const quality=/\b(natural|neural|premium|enhanced|online)\b/i;
 const suitable=(v,lang)=>!novelty.test(v.name)&&(quality.test(v.name)||vendor.test(v.name)||names[lang].test(v.name));
 const voiceScore=(v,lang)=>{
  let score=v.lang.toLowerCase()===langs[lang].toLowerCase()?10:0;
  if(quality.test(v.name))score+=100;
  if(/google/i.test(v.name))score+=60;
  if(/microsoft/i.test(v.name))score+=25;
  if(/\b(samantha|ava|serena|zoe|zosia|agnieszka|siri)\b/i.test(v.name))score+=20;
  if(v.localService)score+=5;
  if(v.default)score+=2;
  return score;
 };
 function voices(lang){
  if(!names[lang])return [];
  const all=(engine()?.getVoices?.()||[]).filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang&&!novelty.test(v.name));
  const candidates=all.filter(v=>suitable(v,lang)).sort((a,b)=>voiceScore(b,lang)-voiceScore(a,lang));
  // Allow a normal platform default only when no curated narrator is present. Never list unknown voices.
  if(!candidates.length)return all.filter(v=>v.default).slice(0,1);
  const seen=new Set();
  return candidates.filter(v=>{const key=v.name.toLowerCase().replace(/\s*\((?:enhanced|premium|natural)\)\s*/g,'').trim();if(seen.has(key))return false;seen.add(key);return true}).slice(0,2);
 }
 function stop(){epoch++;if(audio){audio.pause();audio=null}engine()?.cancel?.();activeUtterance=null}
 function speech(text,lang,status=()=>{}){
  stop();const token=epoch,m=messages(lang),list=voices(lang),preferred=list.find(v=>v.voiceURI===selectedVoice[lang])||list[0];
  if(!engine()||!('SpeechSynthesisUtterance' in window)||!preferred){status(m.unavailable);return false}
  const u=new SpeechSynthesisUtterance(text);u.voice=preferred;u.lang=preferred.lang||langs[lang];u.rate=lang==='pl'?.87:.90;u.pitch=1;u.volume=1;
  activeUtterance=u;status(m.fallback);
  u.onend=()=>{if(token===epoch){activeUtterance=null;status(m.ended)}};
  u.onerror=()=>{if(token===epoch){activeUtterance=null;status(m.unavailable)}};
  engine().speak(u);return true;
 }
 function recordingFor(lang,book,page){return recordings[lang+'-'+book+'-'+page]||null}
 function playPage(lang,book,page,text,status=()=>{}){
  const file=recordingFor(lang,book,page),m=messages(lang);if(!file)return speech(text,lang,status);
  stop();const token=epoch;audio=new Audio('/'+file);audio.preload='none';status(m.recorded);
  audio.onended=()=>{if(token===epoch){audio=null;status(m.ended)}};
  audio.onerror=()=>{if(token===epoch){audio=null;status(m.error)}};
  audio.play().catch(()=>{if(token===epoch){audio=null;status(m.error)}});return true;
 }
 function setVoice(lang,id){selectedVoice[lang]=id}
 function configure(select,lang){
  if(!select)return;
  let list=voices(lang);const selected=list.some(v=>v.voiceURI===selectedVoice[lang])?selectedVoice[lang]:list[0]?.voiceURI;
  select.replaceChildren(...list.map((v,i)=>{const opt=document.createElement('option');opt.value=v.voiceURI;opt.textContent=lang==='pl'?'Głos '+(i+1):'Narrator '+(i+1);opt.selected=v.voiceURI===selected;return opt}));
  select.hidden=list.length<2;select.onchange=()=>setVoice(lang,select.value);
 }
 if(engine()?.getVoices)engine().getVoices();
 engine()?.addEventListener?.('voiceschanged',()=>document.querySelectorAll('select[data-narration-lang]').forEach(el=>configure(el,el.dataset.narrationLang)));
 window.addEventListener('pagehide',stop);
 window.IslandNarrator={speak:speech,stop,playPage,recordingFor,configure,voices,messages};
})();
