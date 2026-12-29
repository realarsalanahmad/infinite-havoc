// Decode individual mono PCM clips only when first heard.
const bank96=new Map(),next96=new Map(),voices96=new Map()
function sfx96(key,level=.3,rate=1,group='ui',gap=.075){
 if(!audio||document.hidden||account.mute||!prefs.master||!prefs.fx||group==='ui'&&prefs.taps93===false)return false
 try{
  const now=audio.currentTime
  if(now<(next96.get(group)||0))return true
  if(!bank96.has(key)){
   const raw=atob(samples96[key]),buffer=audio.createBuffer(1,raw.length/2,22050),out=buffer.getChannelData(0)
   for(let i=0,j=0;i<out.length;i++,j+=2)out[i]=((raw.charCodeAt(j)|raw.charCodeAt(j+1)<<8)<<16>>16)/32768
   bank96.set(key,buffer)
  }
  const src=audio.createBufferSource(),vol=audio.createGain()
  src.buffer=bank96.get(key);src.playbackRate.value=rate
  vol.gain.value=prefs.master*prefs.fx*level
  src.connect(vol);vol.connect(mixer46())
  const old=voices96.get(group)
  if(old){try{old.vol.gain.setTargetAtTime(0,now,.009);old.src.stop(now+.04)}catch{}}
  src.onended=()=>{src.disconnect();vol.disconnect();if(voices96.get(group)?.src===src)voices96.delete(group)}
  src.start(now);voices96.set(group,{src,vol,level,target:vol.gain.value});next96.set(group,now+gap)
  return true
 }catch{return false}
}
function mix96(){
 if(!voices96.size)return
 for(const [group,v] of voices96){
  const off=account.mute||document.hidden||group==='ui'&&prefs.taps93===false
  const next=off?0:prefs.master*prefs.fx*v.level
  if(next!==v.target){v.target=next;v.vol.gain.setTargetAtTime(next,audio.currentTime,.016)}
 }
}
function tap93(type='tap'){
 const key=({back:'menu-close',select:'select',slide:'slider-tick',confirm:'menu-open',toggle:'toggle'})[type]||'click'
 return sfx96(key,type==='slide'?.13:.24)
}
