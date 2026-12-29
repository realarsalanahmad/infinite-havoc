{
 const v=new T.Vector3(),tri=new T.Triangle()
 for(let g of shapes.slice(35,38)){
  let p=g.attributes.position,nearest=Infinity
  for(let i=0;i<p.count;i+=3){
   tri.setFromAttributeAndIndices(p,i,i+1,i+2)
   nearest=Math.min(nearest,tri.closestPointToPoint(new T.Vector3(),v).length())
  }
  assert(nearest>.235)
  console.log('rock core',nearest)
 }
 console.log('batches',oc98.batches.length,oc98.rocks.length)
}
{
 const pos=c.position.clone(),rot=c.quaternion.clone(),z=viewTarget6.value.z
 const count=()=>oc98.batches.reduce((sum,m)=>sum+m.count,0)
 let total=0,cut=0,ridges=0,rocks=0,n=0
 for(let [x,w] of [[0,0],[10,-14],[-10,-17],[14,16],[54,0],[-55,10],[2,-36],[40,29]]){
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   c.position.set(x,Y(x,w)+4.2,w)
   c.lookAt(x+12*Math.sin(a),c.position.y-3,w+12*Math.cos(a))
   c.updateMatrixWorld();viewTarget6.value.z=9
   oc98.enabled=false;sectors34();let baseline=count()
   oc98.enabled=true;sectors34()
   assert.equal(baseline-count(),oc98.skipped)
   total+=baseline;cut+=oc98.skipped;ridges+=oc98.terrain;rocks+=oc98.stone;n++
   oc98.enabled=false;sectors34();assert.equal(count(),baseline)
  }
 }
 assert(cut>0&&cut<total);console.log('views',n,'potential instances',total,'culled',cut,'ridge groups',ridges,'rock groups',rocks)
 const h=height25
 height25=new Float32Array(h.length)
 c.position.set(0,2,0)
 for(let i=0;i<205;i++)for(let j=108;j<118;j++)height25[3*(205*i+j)+1]=6
 assert(ridge98(23,0,0,1,1))
 assert(!ridge98(23,20,0,1,1))
 for(let j=108;j<118;j++)height25[3*(205*102+j)+1]=0
 assert(!ridge98(23,0,0,1,1))
 height25=h
 c.position.copy(pos);c.quaternion.copy(rot);c.updateMatrixWorld();viewTarget6.value.z=z
 oc98.enabled=true;sectors34()
}
