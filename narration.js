// Static narrated audio is preferred; the device voice is an explicitly labelled fallback.
// The build fills this list only when matching, reviewed MP3 narration files exist.
(()=>{
 const recordings={};
 let audio=null,activeUtterance=null,epoch=0,selectedVoice={};
 const langs={en:'en-US',pl:'pl-PL'};
 function messages(lang){return lang==='pl'?{fallback:'Głos urządzenia: ',recorded:'Nagranie narratora',unavailable:'Brak głosu w tym języku. Przeczytajcie bajkę razem.',error:'Nie można odtworzyć nagrania. Spróbuj ponownie.',ended:'Odtwarzanie zakończone.',stopped:'Odtwarzanie zatrzymane.'}:{fallback:'Device voice: ',recorded:'Recorded narrator',unavailable:'No voice for this language is available. You can read together.',error:'Audio could not play. Please try again.',ended:'Finished reading.',stopped:'Reading stopped.'}}
 const engine=()=>window.speechSynthesis;
 const voiceScore=(voice,lang)=>{
  let score=voice.lang.toLowerCase()===langs[lang].toLowerCase()?10:0;
  if(/natural|neural|premium|enhanced|online/i.test(voice.name))score+=100;
  if(/google/i.test(voice.name))score+=60;
  if(/microsoft/i.test(voice.name))score+=20;
  if(/samantha|serena|ava|zoe|zosia|agnieszka|siri/i.test(voice.name))score+=15;
  if(voice.localService)score+=5;
  if(voice.default)score+=2;
  return score;
 };
 function voices(lang){return (engine()?.getVoices?.()||[]).filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang).sort((a,b)=>voiceScore(b,lang)-voiceScore(a,lang))}
 function stop(){epoch++;if(audio){audio.pause();audio=null}engine()?.cancel?.();activeUtterance=null}
 function speech(text,lang,status=()=>{}){
  stop();const token=epoch,m=messages(lang),list=voices(lang),preferred=list.find(v=>v.voiceURI===selectedVoice[lang])||list[0];
  if(!engine()||!('SpeechSynthesisUtterance' in window)||!preferred){status(m.unavailable);return false}
  const u=new SpeechSynthesisUtterance(text);u.voice=preferred;u.lang=preferred.lang||langs[lang];u.rate=lang==='pl'?.87:.90;u.pitch=1;u.volume=1;
  activeUtterance=u;status(m.fallback+preferred.name);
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
  let list=voices(lang);const selected=selectedVoice[lang]||list[0]?.voiceURI;
  select.replaceChildren(...list.map(v=>{const opt=document.createElement('option');opt.value=v.voiceURI;opt.textContent=v.name;opt.selected=v.voiceURI===selected;return opt}));
  select.hidden=list.length<2;select.onchange=()=>setVoice(lang,select.value);
 }
 if(engine()?.getVoices)engine().getVoices();
 engine()?.addEventListener?.('voiceschanged',()=>document.querySelectorAll('select[data-narration-lang]').forEach(el=>configure(el,el.dataset.narrationLang)));
 window.addEventListener('pagehide',stop);
 window.IslandNarrator={speak:speech,stop,playPage,recordingFor,configure,voices,messages};
})();
