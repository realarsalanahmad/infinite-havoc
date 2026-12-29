home()
let dialog92,create92=document.createElement
document.createElement=name=>{
 if(name!=='dialog')return create92(name)
 let buttons={}
 return dialog92={showModal(){this.open=true},remove(){},close(){this.open=false;this.onclose()},querySelector(k){return buttons[k]??={}}}
}
let bal92=account.coins=40
hire14(5);assert(!dialog92.innerHTML.includes('>Confirm<'));dialog92.close()
assert(!account.unlock.includes(5))
account.coins=3500
hire14(5)
let yes92=dialog92.querySelector('.hot').onclick
yes92();yes92();assert.equal(idx,5);assert.equal(account.coins,1400)
let saved92=localStorage
localStorage=new Proxy(saved92,{set(){throw new Error('Storage blocked')}})
train92(5);dialog92.querySelector('.hot').onclick()
assert.equal(rank24(5),0);assert.equal(account.coins,1400);dialog92.close()
localStorage=saved92
for(let n=1;n<=4;n++){train92(5);dialog92.querySelector('.hot').onclick();assert.equal(rank24(5),n)}
assert.equal(account.coins,610);train92(5);assert(!buying92)
assert.equal(rank24(19),0);assert.equal(JSON.parse(localStorage.gbRain).account.train[5],4)
assert(Math.abs(heroCD92(5)-8.4)<.001)
console.log('recruit, double-tap, save rollback and training OK')
options13(5);assert(ui.innerHTML.includes('https://www.youtube.com/@ArsDevS1'));assert(ui.innerHTML.includes('Privacy policy'))
home();start();assert(run.max>=150);assert.equal(run.trail92.length,3)
let gold92=run.gold
for(let q of run.trail92){
 run.x=q.x;run.z=q.z;checkTrail92(run);checkTrail92(run)
}
assert.equal(run.gold,gold92+25);assert.equal(run.found92,3);assert(run.shield29>0)
bank13(run);bank13(run);assert.equal(account.coins,635)
console.log('credits, trail, starter funds and end rewards OK')
for(let id of party6){
 idx=id;account.train[id]=4;H=heroes8[id]
 for(let e of foes)e.o.removeFromParent()
 foes.length=0;queue47.length=0;run.next19=-1;run.guard19=0
 enemy(0,0,2,true)
 let dummy=foes.at(-1);dummy.x=run.x;dummy.z=run.z+1;dummy.deck25=run.deck25;dummy.hp=1e6
 let old=run.casts,num=shots.length;active19()
 assert.equal(run.casts,old+1,'cast '+id);assert(run.next19>t);active19();assert.equal(run.casts,old+1)
 if(id===18){assert.equal(shots.length-num,7);assert.equal(shots.slice(num).filter(q=>q.target).length,1)}
 if(id===19){for(let q of queue47)q.fn();assert(dummy.hp<1e6-300)}
 if(id===2)assert.equal(run.guard19,t+5)
 if(id===0)assert.equal(run.trap19.end,t+2.6)
}
console.log('All '+party6.length+' signature casts and cooldown lockouts OK')
