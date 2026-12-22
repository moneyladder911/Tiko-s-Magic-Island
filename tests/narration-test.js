const vm=require('vm'),fs=require('fs'),assert=require('assert');
let voices=[{lang:'en-US',name:'Basic',voiceURI:'basic',default:true,localService:true},{lang:'en-GB',name:'Natural Narrator',voiceURI:'natural'},{lang:'en-US',name:'Samantha',voiceURI:'sam'},{lang:'en-US',name:'Flo (English (United States))',voiceURI:'flo'},{lang:'pl-PL',name:'Google Polski',voiceURI:'polish'},...['Albert','Bad News','Bahh','Bells','Boing','Bubbles','Cellos','Fred','Good News','Grandma','Grandpa','Jester','Junior','Kathy','Organ','Ralph','Zarvox','Whisper'].map(name=>({lang:'en-US',name,voiceURI:name,localService:true}))];
let spoken=null,stopped=0,played=null,paused=false,status='';
const synth={getVoices:()=>voices,cancel:()=>stopped++,speak:u=>spoken=u,addEventListener(){}};
class Utterance{constructor(text){this.text=text}}
class Audio{constructor(url){this.url=url;played=this}play(){return Promise.resolve()}pause(){paused=true}}
const window={speechSynthesis:synth,SpeechSynthesisUtterance:Utterance,addEventListener(){}};
const ctx=vm.createContext({window,SpeechSynthesisUtterance:Utterance,Audio,document:{createElement:()=>({})}});
vm.runInContext(fs.readFileSync('narration.js','utf8').replace('const recordings={};','const recordings={"en-1-1":"narration-en-1-1.mp3"};'),ctx);
const n=window.IslandNarrator;
assert.deepEqual(Array.from(n.voices('en'),v=>v.voiceURI),['natural','sam']);assert.equal(n.voices('pl')[0].voiceURI,'polish');
const select={replaceChildren(...opts){this.options=opts}};n.configure(select,'en');assert.equal(select.hidden,false);assert.equal(select.options.length,2);assert.equal(select.options[1].textContent,'Narrator 2');
n.configure(select,'pl');assert.equal(select.hidden,true);assert.equal(select.options.length,1);

assert.equal(played,null);assert.equal(spoken,null);
n.playPage('en',1,1,'First page',s=>status=s);assert.equal(played.url,'/narration-en-1-1.mp3');assert.equal(status,'Recorded narrator');assert.equal(spoken,null);
n.playPage('pl',1,1,'Pierwsza strona',s=>status=s);assert(paused);assert.equal(spoken.voice.voiceURI,'polish');assert.equal(spoken.lang,'pl-PL');assert.equal(status,'Czytanie…');
n.playPage('en',1,2,'Second page',s=>status=s);assert.equal(spoken.voice.voiceURI,'natural');
n.configure(select,'en');select.value='sam';select.onchange();n.playPage('en',1,2,'Second page',()=>{});assert.equal(spoken.voice.voiceURI,'sam');
voices=[{lang:'en-US',name:'Bad News',voiceURI:'bad',default:true},{lang:'en-US',name:'Bubbles',voiceURI:'bubble'}];n.configure(select,'en');assert.equal(select.hidden,true);assert.equal(select.options.length,0);assert.equal(n.speak('Test','en'),false);
n.stop();assert(stopped>2);
console.log('PASS: narration is on-demand, static MP3 preferred, correct-language fallback, higher-quality voice ranking, cancellation.');
