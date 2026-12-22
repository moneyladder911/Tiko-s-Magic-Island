const vm=require('vm'),fs=require('fs'),assert=require('assert');
const voices=[{lang:'en-US',name:'Basic',voiceURI:'basic',default:true,localService:true},{lang:'en-GB',name:'Natural Narrator',voiceURI:'natural'},{lang:'pl-PL',name:'Google Polski',voiceURI:'polish'}];
let spoken=null,stopped=0,played=null,paused=false,status='';
const synth={getVoices:()=>voices,cancel:()=>stopped++,speak:u=>spoken=u,addEventListener(){}};
class Utterance{constructor(text){this.text=text}}
class Audio{constructor(url){this.url=url;played=this}play(){return Promise.resolve()}pause(){paused=true}}
const window={speechSynthesis:synth,SpeechSynthesisUtterance:Utterance,addEventListener(){}};
const ctx=vm.createContext({window,SpeechSynthesisUtterance:Utterance,Audio});
vm.runInContext(fs.readFileSync('narration.js','utf8').replace('const recordings={};','const recordings={"en-1-1":"narration-en-1-1.mp3"};'),ctx);
const n=window.IslandNarrator;
assert.equal(n.voices('en')[0].voiceURI,'natural');assert.equal(n.voices('pl')[0].voiceURI,'polish');
assert.equal(played,null);assert.equal(spoken,null);
n.playPage('en',1,1,'First page',s=>status=s);assert.equal(played.url,'/narration-en-1-1.mp3');assert.equal(status,'Recorded narrator');assert.equal(spoken,null);
n.playPage('pl',1,1,'Pierwsza strona',s=>status=s);assert(paused);assert.equal(spoken.voice.voiceURI,'polish');assert.equal(spoken.lang,'pl-PL');assert(status.startsWith('Głos urządzenia'));
n.playPage('en',1,2,'Second page',s=>status=s);assert.equal(spoken.voice.voiceURI,'natural');
n.stop();assert(stopped>2);
console.log('PASS: narration is on-demand, static MP3 preferred, correct-language fallback, higher-quality voice ranking, cancellation.');
