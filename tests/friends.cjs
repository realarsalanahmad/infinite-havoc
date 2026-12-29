const memory={'handles/rival':'b','profiles/b':'Rival'}
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm')
const elements={},events={},storage=new Map(),writes=[]
let current=null,authChange
const tick=()=>new Promise(r=>setImmediate(r))
const env={
 location:{protocol:'https:',reload(){}},updateBoard99(){},setTimeout,console,
 HAVOC_CONFIG:{apiKey:'demo',authDomain:'local',projectId:'test',appId:'123',databaseURL:'db'},
 document:{getElementById:id=>elements[id]??={},querySelector:()=>({}),querySelectorAll:()=>[]},
 localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)},
 modules:[
 {initializeApp:()=>({})},
 {getAuth:()=>({}),setPersistence:async()=>{},GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>({user:{uid:'a'}}),onAuthStateChanged:(_,fn)=>authChange=fn},
 {getDatabase:()=>({}),ref:(_,k)=>k,query:(k,o,n)=>k+o+n,orderByChild:v=>v,limitToLast:n=>n,
 onValue(k,fn){events[k]=fn;return ()=>{}},
 async get(k){return {val:()=>memory[k]||null}},
 async update(_,updates){
  for(const k in updates)if(memory[k])throw Error('conflict')
  Object.assign(memory,updates)
 },
 async set(k,v){
  if(v)memory[k]=v;else delete memory[k]
  events['friends/a'](Object.keys(memory).filter(id=>id.startsWith('friends/a/')).map(id=>({key:id.split('/')[2],val:()=>memory[id]})))
 },async runTransaction(k,fn){assert.equal(k,'scores/a');const row=fn(current);if(row){current=row;writes.push(row)}}
 }]
}
env.window=env
const script=fs.readFileSync('source/cloud.js','utf8').replace(/await Promise.all\(.*\)/,'modules')
vm.runInNewContext(script,env)
;(async()=>{
 await tick()
 await elements.google99.onclick()
 const a=env.arena99
 assert(a.online);assert.equal(a.key,'havoc99.a')

 events['.info/connected']({val:()=>true})
 await assert.rejects(a.claim('rIVaL'),/already taken/)
 await assert.rejects(a.claim('X!'),/letters/)
 assert.equal(await a.claim('Falcon_2'),'Falcon_2')
 assert.equal(memory['handles/falcon_2'],'a')
 await assert.rejects(a.findFriend('Falcon_2'),/your name/)
 await assert.rejects(a.findFriend('Missing'),/No player/)
 const friend=await a.findFriend('RIVAL')
 assert.equal(friend.name,'Rival')
 await a.follow(friend.id,friend.name)
 events['scores/b']({val:()=>({score:450,hero:24,name:'Rival'})})
 assert.equal(a.friends.get('b').score,450)
 events['scores/b']({val:()=>({score:800,hero:25,name:'Rival'})})
 assert.equal(a.friends.get('b').score,800)
 await a.follow('b',null)
 assert.equal(a.friends.size,0)
 console.log('Mock registration, case conflict, lookup, follow, score refresh and removal passed')
})().catch(e=>{console.error(e);process.exitCode=1})
