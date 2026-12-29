document.hidden=false;account.mute=false;Object.assign(prefs,{taps93:true,master:1,fx:.7})
let tapCount93=0,buf93,vol93
audio={currentTime:3,createBuffer(ch,n){buf93=new Float32Array(n);return {getChannelData:()=>buf93}},createBufferSource(){return {playbackRate:{},start(){tapCount93++},stop(){},connect(){}}},createGain(){vol93={};vol93.setTargetAtTime=v=>vol93.value=v;return {gain:vol93,connect(){}}}}
mixer46=()=>({})
tap93();tap93();assert.equal(tapCount93,1)
assert(buf93.every(Number.isFinite));assert(Math.max(...buf93)<1);assert(Math.abs(buf93.at(-1))<.001);assert(vol93.value<.25)
audio.currentTime+=.2;prefs.taps93=false;tap93();assert.equal(tapCount93,1)
audio.currentTime+=.2;prefs.taps93=true;account.mute=true;tap93();assert.equal(tapCount93,1)
account.mute=false;tap93('back');assert.equal(tapCount93,2)
console.log('tap waveform, duplicate guard, toggle and mute OK')
for(let key of Object.keys(samples96)){
 audio.currentTime+=4
 assert(sfx96(key,.3,1,'test'))
 let data=bank96.get(key).getChannelData(0)
 assert(data.length>1000&&data.every(x=>Number.isFinite(x)&&Math.abs(x)<1)&&data.some(x=>x>.04))
}
audio.currentTime+=4;roar32(22,false);assert(voices96.has('boss'))
account.mute=true;mix96();assert.equal(vol93.value,0)
console.log(bank96.size,'clips, mute, boss OK')
