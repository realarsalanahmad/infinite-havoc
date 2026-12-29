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
 async get(k){return {val:()=>'Motu'}},async runTransaction(k,fn){assert.equal(k,'scores/a');const row=fn(current);if(row){current=row;writes.push(row)}}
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
 a.submit(75,24,'Motu');assert.equal(writes.length,0)
 assert.equal(storage.size,1)
 events['.info/connected']({val:()=>true})
 a.submit(100,25,'Patlu')
 await tick()
 assert.equal(current.score,100)
 assert.equal(storage.size,0)
 a.submit(88,24,'Motu')
 await tick()
 assert.equal(writes.length,2)
 events['scores/a']({val:()=>current})
 events.scoresscore50([{key:'a',val:()=>current},{key:'b',val:()=>({score:820,hero:19,name:'Rocco'})}])
 assert(a.rows[1].me);assert.equal(a.rows[0].score,820)
 assert.deepEqual(Object.keys(current).sort(),['hero','name','score'])
 events['.info/connected']({val:()=>false})
 a.submit(230,25,'Patlu');a.submit(222,19,'Rocco')
 events['.info/connected']({val:()=>true});await tick()
 assert.equal(current.score,230)
 console.log('Mock auth, offline queue, reconnect, transaction ordering and leaderboard listener passed')
})().catch(e=>{console.error(e);process.exitCode=1})
