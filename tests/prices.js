{
 audio14=()=>{};sound=()=>{};cue34=()=>{}
 home();start()
 const p=run, starter=loot.find(x=>x.starter100)
 assert(starter&&starter.cost===50)
 for(let i=0;i<5;i++){
  const price=[50,80,120,160,200][i]
  if(i)drop(p.x,p.z,'chest')
  const a=i?loot.at(-1):starter
  if(i){a.grade=i-1;a.cost=crate100(a.grade)}
  p.x=a.x;p.z=a.z;p.gold=price-1
  assert.equal(nearestPickup(p),a)
  let n=totals[2]
  open15(a);assert.equal(p.gold,price-1);assert(loot.includes(a))
  p.gold=price+7
  open15({});assert.equal(p.gold,price+7)
  open15(a);assert.equal(p.gold,7);assert.equal(mode,'pick')
  assert(p.reward28);assert.equal(totals[2],n+1)
  assert(ui.innerHTML.includes(['Starter','Common','Rare','Epic','Legendary'][i]))
  assert(!collect(a));assert.equal(p.gold,7)
  claim28(p.reward28.item==='skill'?3:undefined);assert.equal(mode,'play')
  assert(!p.reward28)
 }
 let light=[sky9.intensity,sun9.intensity]
 home()
 assert.equal(sky9.intensity,1.48);assert.equal(sun9.intensity,2.3)
 console.log('All five prices, short balance, stale target, debit, reward, duplicate and lobby lighting passed')
}
