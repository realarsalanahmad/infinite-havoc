for(let id of [66,70]){
 let b=new T.Object3D();b.morphTargetInfluences=[0,0,0]
 let e={visitor:id}
 pose66(e,b,0)
 for(let j=0;j<300;j++){
  e.attack66={start:t-.5,end:t+.5};pose66(e,b,0)
  assert(b.scale.x<1.25&&b.scale.y>.73)
 }
 e.attack66=null;pose66(e,b,0);assert.equal(b.scale.x,1);assert.equal(b.scale.y,1)
}
function finite91(root){
 root.updateMatrixWorld(true)
 root.traverse(o=>{assert(o.matrixWorld.elements.every(Number.isFinite),'bad transform '+o.name);if(o.morphTargetInfluences)assert(o.morphTargetInfluences.every(Number.isFinite),'bad morph')})
}
console.log("jump cycles OK")
idx=19;H=heroes8[idx]??=champion(idx)
run.gun51=run.elapsed+60;run.next51=0;run.last51=-10;run.sl27=null;run.y=0
for(let i=0;i<60;i++){
 run.attack=(i%6)*.035;run.hand91=i%2?1:-1
 moveKnight(false,run);equip51(run,false)
 assert.equal($('glacier51').lastElementChild.textContent,stamp10(60-i))
 run.elapsed++
 finite91(H.o)
}
fire51(run);equip51(run,false);assert($('glacier51').hidden)
console.log('boxer, Glacier countdown OK')
for(let f of foes)finite91(f.o)
for(let i of [60,61,62,66,68,69,70,95,96,0,1,2,3,4,6,7,9,10,11,12,14,15,16,17,18,19])enemy(i,i*1.1,4,true)
run.gun51=run.elapsed+60;run.hp=run.max;run.inv=500
for(let i=0;i<125;i++){
 update(.02);moveKnight(false,run);equip51(run,false)
 for(let e of foes)if(e.o.visible)finite91(e.o)
 assert(Number.isFinite(run.hp))
}
console.log('combat stress OK',foes.length,run.last51)
for(let id of party6){
 idx=id;H=heroes8[id]??=champion(id)
 for(let f=0;f<9;f++){
  run.gait=f/8;run.walk=f*.83;run.moving=true;run.attack=.024*f
  moveKnight(false,run);pose19(run);steel27(run,false);equip51(run,false)
  finite91(H.o)
 }
}
console.log('roster transforms OK',party6.length)
