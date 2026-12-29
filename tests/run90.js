audio14=()=>{};sound=()=>{};cue34=()=>{}
home();start();console.log('started',region74,loot.length)
let p90=run,sequence90=[region74]
for(let k=0;k<3;k++){
 assert.equal(tier,k)
 assert(loot.some(l=>l.type==='chest'&&l.starter100&&l.cost===50))
 let shop=stall30(p90)
 assert(shop,'shop site')
 p90.shop30=shop;p90.x=shop.x;p90.z=shop.z;p90.gold=0
 market30();assert.equal(mode,'market')
 buy30(0);assert(!shop.sold)
 p90.gold=150;let price=stock30(p90)[0][2]
 buy30(0);buy30(0);assert.equal(p90.gold,150-price);assert.equal(mode,'play')
 for(let j=0;j<6;j++)update(.02)
 if(k===2)break
 camp();for(let j=0;j<55&&flight33;j++)fly33(.05)
 assert.equal(mode,'play');sequence90.push(region74)
}
assert.equal(new Set(sequence90).size,3)
for(let k=0;k<5;k++){
 t=run.shift90+1;run.elapsed=t+360;run.cool[0]=t+6;run.inv=99
 run.duel74={};assert.equal(shuffle90(run),false);run.duel74=null;run.rest74=t+1
 run.event69.g=null;run.y=0;run.boost=0
 let snapshot=()=>JSON.stringify([run.gold,run.score,run.hp,run.deck,run.cool,run.elapsed,run.kills,run.wave,run.art])
 let before=snapshot(),last=region74
 assert(shuffle90(run))
 for(let j=0;j<40&&drift90;j++)passage90(.05)
 assert.equal(snapshot(),before);assert(!drift90);assert(last!==region74)
 sequence90.push(region74)
 assert(groundGeo.attributes.ridge90.count===42025)
 for(let n=0;n<5;n++)update(.02)
}
console.log('transition and economy OK',sequence90)
for(let j=0;j<240;j++)update(.025)
console.log('wave',run.wave,'foes',foes.length)
drop(run.x,run.z,'coin');drop(run.x,run.z,'coin')
let pile=loot.find(q=>q.type==='coin'&&q.count>=2)
assert(pile)
c.position.set(run.x,base25(run)+4,run.z+5);c.lookAt(run.x,base25(run),run.z);c.updateMatrixWorld();sectors34();instances30()
assert(coins90.count>0)
let g90=run.gold;collect(pile);assert.equal(run.gold,g90+pile.count*5)
console.log('coin stack and instancing OK',coins90.count)
let sh90={...T.ShaderLib.basic,uniforms:{}}
materials.land33.onBeforeCompile(sh90)
assert(sh90.vertexShader.includes('ridge90')&&sh90.fragmentShader.includes('glint90'))
console.log('shader hooks OK, quality',quality79)
