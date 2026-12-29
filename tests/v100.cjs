// Headless logic check. Uses game Three.js geometry. DOM, audio and GPU output are stubbed.
const fs=require('fs'),vm=require('vm'),read=f=>fs.readFileSync('source/'+f,'utf8')
function stub(){
 let self
 const fn=function(){return self}
 self=new Proxy(fn,{get(o,k){
 if(k in o)return o[k]
 if(k===Symbol.toPrimitive)return ()=>0
 if(k===Symbol.iterator)return function*(){}
 if(k==='getImageData'||k==='createImageData')return (x,y,w,h)=>({data:new Uint8ClampedArray((w||x)*(h||y)*4)})
 if(k==='querySelectorAll')return ()=>[]
 if(k==='contains')return ()=>false
 if(k==='getContext')return ()=>self
 if(k==='getBoundingClientRect')return ()=>({x:0,y:0,width:900,height:500})
 if(k==='children')return []
 if(k==='hidden'||k==='matches'||k==='checked')return false
 if(k==='width'||k==='height')return 512
 return o[k]=stub()
 }})
 return self
}
const els={},dom=stub()
dom.getElementById=k=>els[k]??=stub();dom.createElement=()=>stub();dom.querySelector=()=>null
dom.fullscreenElement=null;dom.webkitFullscreenElement=null;dom.documentElement={style:stub()};
const env={TextDecoder,console,performance,document:dom,localStorage:{getItem:()=>null,setItem(){}},navigator:{maxTouchPoints:1,deviceMemory:1},Image:stub(),Path2D:stub(),Audio:stub(),requestAnimationFrame(){},addEventListener(){},removeEventListener(){},innerWidth:960,innerHeight:540,devicePixelRatio:1,matchMedia:()=>stub(),setTimeout(){},setInterval(){},clearInterval(){},clearTimeout(){},atob,btoa,URL,Blob,location:{search:''},URLSearchParams,history:stub(),screen:stub(),assert:require('assert'),stub}
env.window=env;env.self=env
vm.createContext(env)
try{
for(let f of ['three.min.js','models.js','assets94.js','duo.js','havoc95.js','samples96.js','sound96.js','game.js']){
 if(f==='game.js')env.THREE.WebGLRenderer=function(){return stub()}
 vm.runInContext(read(f),env,{filename:f})
}
vm.runInContext(fs.readFileSync('tests/combat100.js','utf8'),env)}catch(e){console.error(e.stack.split('\n').map(x=>x.slice(0,158)).join('\n'));process.exitCode=1}
