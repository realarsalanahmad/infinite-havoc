{
 audio14=()=>{};sound=()=>{};cue34=()=>{}
 home();start()
 const p=run
 const patterns=new Set()
 for(let k=4;k<=26;k++){
  titan13(k)
  const e=p.duel74
  assert(e&&e.kind===k)
  assert(foes.length===1)
  let last=-1
  for(let round=1;round<=12;round++){
    e.rage=round>=3
    guardian(e,p)
    if(round%3===0){
      assert(e.surge99&&e.surge99.at===t)
      patterns.add(e.tell78)
      assert(hazards.length>=3)
      assert(hazards.every(h=>h.delay>=.77&&Number.isFinite(h.x+h.z)&&h.owner78===e))
      t+=.52
      const b=e.o.children[0]
      pose99(e,b)
      assert(Number.isFinite(b.rotation.x+b.position.y))
    }else if(k>=19){assert(last!==e.move83);last=e.move83}
    p.inv=10
    for(let step=0;step<32;step++){t+=.1;for(let j=queue47.length-1;j>=0;j--)if(queue47[j].at<=t)queue47.splice(j,1)[0].fn();dangerStep(p,.1)}
    assert.equal(hazards.length,0)
    e.lunge26=null
  }
  if(!e.mid26){
   assert(e.max>=5400)
   e.hp=e.max*.27
   guardian(e,p)
   assert.equal(hazards.length,7)
   assert.equal(queue47.filter(q=>q.owner100===e).length,2)
   pose101(e)
   assert(e.crest101.children.length>=3)
   crack83(e,3)
   assert(!hazards.length&&!queue47.some(q=>q.owner100===e))
   t+=4
  }
  e.call74=t;e.strike78=0;e.wind74=null
  call74(p)
  if(e.calling74){t+=1.1;call74(p);assert(foes.length<=4&&foes.length>1);assert(foes.every(f=>f===e||f.owner74===e))}
  surge99(e,p,0)
  finish74(p)
  for(const event of queue47.splice(0))event.fn()
  assert(!p.duel74&&!hazards.length&&!shots.some(s=>s.bad)&&!foes.length)
 }
 assert.equal(patterns.size,4)
 console.log('23 encounters, 276 regular attacks, final phases, four phase patterns and post-duel cleanup passed')
 window.arena99={online:true,rows:[],status:'Live'}
 for(let n=0;n<=50;n++){
  ranks13()
  assert(!ui.innerHTML.includes('BOT'))
  assert(!podium85().includes('BOT'))
  assert(!ui.innerHTML.includes('<img onerror'))
  arena99.rows.push({id:777,name:'<img onerror>',score:100-n})
 }
 console.log('Empty / partial / full scoreboards and unsafe aliases passed')
}
