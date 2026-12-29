assert.equal(party6.length,15)
assert.equal(classes14.length,15)
assert(!party6.includes(21)&&!account.unlock.includes(21))
assert.equal(new Set(party6.map(i=>powers19[i][0])).size,15)
assert.equal(new Set(party6.map(i=>cast[i][0])).size,15)
function case94(i){
 run.bike95=null;idx=i;H=heroes8[i];account.train[i]=0;style6=0
 for(let f of foes)f.o.removeFromParent()
 foes.length=queue47.length=marks47.length=0
 Object.assign(run,{x:0,z:0,y:0,deck25:false,next19:-1,guard19:0,sl27:null,edge69:0,stance30:0,nextBlade:-1,duel74:null,trap19:null,casting:-1,cast94:null})
 run.set[3]=0
}
function foe94(x,z,hp=1000){
 enemy(0,0,2,true)
 let f=foes.at(-1);Object.assign(f,{x,z,deck25:false,hp,max:hp,arrive78:-1,k:0,mid26:false,new26:false,hit:0})
 return f
}
for(let i of [24,25]){
 case94(i)
 assert(account.unlock.includes(i));assert(H.surfaces.length);assert(H.surfaces.every(o=>o.isSkinnedMesh))
 let target=foe94(1,0,200),far=foe94(11,0),boss=foe94(-1,0,3000);boss.k=5
 bolt(run,target,false);assert.equal(shots.at(-1).type,i===24?0:1)
 active19();assert(Math.abs(run.next19-t-10)<.0001)
 let start94=t
 for(let j=1;j<=32;j++){
  t=start94+j*.05;step31(.05,run)
  moveKnight(false,run);pose19(run);steel27(run,false)
  if(i===24&&j===7)assert(H.b.position.y>3.6)
  for(let k=0;k<batch47.count*3;k++)assert(Number.isFinite(pos48.array[k]))
  if(i===24&&j===13)assert.equal(target.hp,200)
 }
 assert(target.hp<=0);assert.equal(far.hp,1000);assert(boss.hp<3000&&boss.hp>0)
 if(i===25)assert(boss.hp<2760&&target.frozen>start94+1.1)
 console.log('Impact, cooldown and radius OK',cast[i][0])
}
case94(22)
let surrounding94=[[2,0],[0,2],[0,-2],[-2,0]].map(([x,z])=>foe94(x,z))
let beyond94=foe94(5,0)
swing27(run);t+=run.sl27.len*.4;fightStep27(run,.02);assert(surrounding94.every(e=>e.hp<1000));assert.equal(beyond94.hp,1000)
batch47.count=0;sword49(run);assert(batch47.count>200)
console.log('360 degree sword damage and geometry OK')
for(let i of [24,25,22]){
 home();crew13(i);assert(ui.innerHTML.includes(cast[i][0]));assert(!ui.innerHTML.includes('Aurel'));selectHero(i);assert.equal(idx,i);start();for(let j=0;j<12;j++)update(.02)
}
console.log('Crew select and new game OK')
for(let i of [6,8,15,21])assert(!party6.includes(i)&&!account.unlock.includes(i))
for(let i of [22,16]){
 case94(i)
 let f=foe94(1,0),remote=foe94(15,0)
 active19();assert(run.bike95)
 for(let tick=0;tick<67;tick++){
 t+=.02;step31(.02,run)
 moveKnight(false,run);pose19(run);steel27(run,false);animateBike95(H,run,false);finite91(H.o)
 if(tick===14)assert(H.mount95.bike.visible)
 }
 assert(f.hp<800&&remote.hp===1000)
 assert(!H.mount95.bike.visible)
 console.log('Bike hit and recovery OK',cast[i][0])
}
run.record95=true;run.xp31=34;run.reward=18;over31(run)
assert(ui.innerHTML.includes('Next run')&&ui.innerHTML.includes('NEW BEST'))
market31(run);assert(ui.innerHTML.includes('trade95_7'))
console.log('Market and recap markup OK')
