home()
let dialog92,create92=document.createElement
document.createElement=name=>{
 if(name!=='dialog')return create92(name)
 let buttons={}
 return dialog92={showModal(){this.open=true},remove(){},close(){this.open=false;this.onclose()},querySelector(k){return buttons[k]??={}}}
}
{
 assert.equal(quality79,1);assert.equal(prefs.fps,90)
 for(let hz of [60,90,120,144,165,240]){
  rate100=0
  let n=0
  for(let i=0;i<hz*10;i++)if(due100(i*1000/hz,90))n++
  assert(Math.abs(n-10*Math.min(90,hz))<=1,'pacing '+hz+' '+n)
 }
 console.log('Low default, simulated 90 cap at six refresh rates passed')
 account.coins=100;wallet=80
 hire14(5);dialog92.querySelector('.gem100').onclick()
 const pay=dialog92.querySelector('.hot').onclick;pay();pay()
 assert.equal(wallet,45);assert.equal(account.coins,100);assert.equal(idx,5)
 let storage=localStorage
 localStorage=new Proxy(storage,{set(){throw Error('blocked')}})
 train92(5);dialog92.querySelector('.gem100').onclick();dialog92.querySelector('.hot').onclick()
 assert.equal(wallet,45);assert.equal(rank24(5),0);dialog92.close()
 localStorage=storage
 for(let n of [3,6,10,15]){
  let prev=wallet
  train92(5);dialog92.querySelector('.gem100').onclick();dialog92.querySelector('.hot').onclick()
  assert.equal(wallet,prev-n);assert.equal(account.coins,100)
 }
 assert.equal(rank24(5),4)
 console.log('Diamond recruitment, double confirm, rollback and all upgrade tiers passed')
 document.createElement=create92
 audio14=()=>{};sound=()=>{};cue34=()=>{};start()
 const p=run,first=stock30(p)[0][2]
 let old=[0,1,2,3].map(i=>crate100(i))
 p.wave=16;p.kills=400;p.crates100=14
 assert(stock30(p)[0][2]>first)
 assert.deepEqual(old,[80,120,160,200]);old.forEach((v,i)=>assert.equal(crate100(i),v));assert.equal(crate100(0,true),50)
 console.log('Progressive merchant and fixed chest prices passed',old,[0,1,2,3].map(i=>crate100(i)))
 titan13(26)
 const e=p.duel74
 e.arrive78=0;t+=2;e.x=p.x+4;e.z=p.z
 bolt(e,p,true);let q=shots[shots.length-1]
 q.o.position.set(p.x+1,base25(p)+1,p.z)
 dodge67(p);assert(!q.bad&&q.target===e&&p.counter67>t)
 e.pending100=true;e.strike78=0;dangerStep(p,.01);assert(hazards.some(x=>x.pulse100))
 p.inv=0;p.y=0;p.burst=0;p.guard19=0
 for(let i=0;i<70;i++){t+=.02;dangerStep(p,.02)}
 assert(hazards.some(x=>x.hit100))
 crack83(e,3);assert(e.stun100>t&&!hazards.length)
 for(let i=0;i<6;i++){p.link100={id:(i+1)%6,end:t+1};link100(p,i,[e]);assert(!p.link100);assert(Number.isFinite(e.hp))}
 console.log('Projectile parry, travelling ring collision, stagger cancellation and six links passed')
}
