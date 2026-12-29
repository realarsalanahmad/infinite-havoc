// Local profile. A blank age stays unset, including after returning to the player card.
function welcome95(edit=false){
 if(!edit&&account.joined95)return
 const d=document.createElement('dialog');d.className='havoc95 gate95'
 d.innerHTML=`<form novalidate><div class="art95"><div class="brand95"></div>${portrait14(idx)}<strong>${cast[idx][0]}</strong></div>
 <section><small>INFINITE HAVOC　/　PLAYER ID</small><h2>${edit?'Edit profile':'Player profile'}</h2>
 <label for="alias95">Player name</label><input id="alias95" placeholder="Riftwalker" maxlength="16" autocomplete="off" spellcheck="false">
 <label for="age95">Age <small>optional</small><output></output></label><input type="range" id="age95" min="0" max="100" step="1" value="${Number(account.age95)||0}">
 <p>Leave blank to play as Riftwalker. Age stays on this device.</p>
 <button class="cta95" type="button">${edit?'Save changes':'Enter lobby'}　›</button></section></form>`
 document.body.append(d)
 const name=d.querySelector('#alias95'),slide=d.querySelector('#age95'),val=d.querySelector('output')
 if(edit||account.name!=='Riftwalker')name.value=clean13(account.name)
 slide.oninput=()=>{val.textContent=slide.value>0?slide.value:'—';slide.style.setProperty('--pct',slide.value+'%')}
 slide.oninput()
 name.oninput=()=>name.setCustomValidity('')
 d.oncancel=e=>{if(!edit||busy)e.preventDefault()}
 d.onclose=()=>d.remove()
 const go=d.querySelector('.cta95')
 let busy=false
 const cloud=window.arena99?.online?window.arena99:null
 if(cloud){
  if(!edit){
   const leave=document.createElement('button')
   leave.type='button';leave.textContent='Switch account';leave.className='leave101'
   leave.onclick=()=>cloud.leave()
   d.querySelector('section').append(leave)
  }
  name.readOnly=!!cloud.profile
  if(cloud.profile)name.value=cloud.profile
  d.querySelector('p').textContent=cloud.profile?'Your online name is permanent. Age stays on this device.':'Unique permanent name · 3–16 letters, numbers or underscores.'
 }
 async function join(e){
  e.preventDefault()
  if(busy)return
  if(cloud&&!cloud.profile){
   const candidate=name.value.trim()
   if(!/^[a-zA-Z0-9_]{3,16}$/.test(candidate)){
    d.querySelector('p').textContent='Use 3–16 letters A–Z, numbers or underscores.'
    name.focus();return
   }
  }
  busy=true
  if(cloud){
   go.disabled=true
   try{name.value=await cloud.claim(name.value)}
   catch(err){d.querySelector('p').textContent=err.message;go.disabled=false;busy=false;return}
   go.disabled=false
  }
  account.name=clean13(name.value);account.age95=Number(slide.value)||null;account.joined95=true
  persist();audio14();tap93('confirm')
  if(edit){d.close();card31();return}
  go.disabled=true;name.blur();d.close();home()
 }
 go.onclick=join
 d.querySelector('form').onsubmit=join
 name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)join(e)}
 d.showModal()
 if(navigator.maxTouchPoints)name.blur()
}
function badge95(j){
 return '<svg class="stamp95" viewBox="0 0 256 256" aria-hidden="true"><use href="#'+j+'"/></svg>'
}
function market95(p){
 ui.className='havoc95';ui.scrollTop=0
 let swaps=[0,1,2,3,4,5].filter(i=>!p.deck.includes(i))
 ui.innerHTML=`<section class="store95"><header><h2>Rift Market</h2><div>${cashIcon31(p.gold)}　${ico(27,'#b494e6',24)} ${min(p.earned,wallet)}</div><button onclick="play()">Leave　×</button></header>
 <nav><small>SKILL SLOT</small>${p.deck.map((i,j)=>button(icon16(i,23)+arts[i],'run.selected='+j+';slots14(run);market30()',j===p.selected)).join('')}</nav>
 <article>${stock30(p).map(([name,desc,g,b,can],j)=>{
  let ok=can&&p.gold>=g&&min(wallet,p.earned)>=b
  return '<button '+(ok?'':'disabled')+' onclick="buy30('+j+')">'+(j<8?badge95('trade95_'+j):icon16(j===8?p.deck[p.selected]:swaps[j-9],46))+'<span><strong>'+name+'</strong><small>'+desc+'</small><b>'+(can?ico(b?27:18,'white',17)+' '+(b||g):'Complete')+'</b></span></button>'
 }).join('')}</article><footer>One purchase per visit　◆　Upgrades last for this run</footer></section>`
}
function over95(p){
 const q=xp31(),best=max(save.record||0,p.score)
 ui.className='havoc95 result97';ui.scrollTop=0
 ui.innerHTML=`<section class="recap95"><aside>${portrait14(idx)}<h2>${cast[idx][0]}</h2><strong>${clean13(account.name)}</strong><p>Level ${q.level}　 +${p.xp31} XP</p><meter max="500" value="${q.xp}"></meter></aside>
 <div><small>${region18().toUpperCase()}　 /　WAVE ${p.wave}</small><h1>Run Over</h1>
 <header><span>Score <strong>${points85(p.score)}</strong></span><b>${p.record95?'★ NEW BEST':'Best　'+points85(best)}</b></header>
 <article>${[[24,stamp10(p.elapsed),'Survived'],[16,p.kills,'Kills'],[35,p.peak,'Top streak'],[0,p.casts,'Skills cast']].map(([i,v,n])=>'<div>'+icon16(i,29)+'<strong>'+v+'</strong><small>'+n+'</small></div>').join('')}</article>
 <section>Run rewards　${cashIcon31(p.reward)}　${icon16(27,24)} +${p.earned}</section>
 <footer>${button('Home','selectHero(idx)')+button('Ranks','ranks13()')}<button class="cta95" onclick="start()">Next run　▶</button></footer></div></section>`
}
function readout95(el,value){if(el._last95!==value){el.innerHTML=value;el._last95=value}}
function glacier95(tag){
 const box=$('bag13').getBoundingClientRect(),parent=$('hud').getBoundingClientRect()
 const ratio=parent.width/($('hud').offsetWidth||parent.width)||1
 tag.style.setProperty('left',((box.left-parent.left)/ratio)+'px','important')
 tag.style.setProperty('top',((box.bottom-parent.top)/ratio+4)+'px','important')
}
// One vertex-colour batch per rigid piece, including both wheels.
function bake95(g){
 const positions=[],colours=[],indices=[],m=new T.Vector3()
 for(let mesh of g.children.slice()){
  if(!mesh.isMesh)continue
  const geo=mesh.geometry,a=geo.attributes.position,base=positions.length/3
  mesh.updateMatrix()
  for(let j=0;j<a.count;j++){
   m.fromBufferAttribute(a,j).applyMatrix4(mesh.matrix);positions.push(m.x,m.y,m.z)
   const c=mesh.material.color;colours.push(c.r,c.g,c.b)
  }
  for(let j=0;j<(geo.index?.count||a.count);j++)indices.push(base+(geo.index?geo.index.getX(j):j))
  g.remove(mesh)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(colours,3));geo.setIndex(indices);geo.computeVertexNormals()
 g.add(new T.Mesh(geo,materials.batch95??=new T.MeshLambertMaterial({vertexColors:true})))
 return g
}
function cycle95(q,id){
 const bike=group(q.o),wheels=[],ink=0x14152a,rim=0xb6d7ed,paint=id===22?0xe52e19:0x693bc4,glow=id===22?0xffbe32:0x61ebff
 function link(a,b,width,color){
  const A=V(...a),B=V(...b),D=B.clone().sub(A),p=A.lerp(B,.5)
  const mesh=part(bike,2,color,p.x,p.y,p.z,width,D.length(),width)
  mesh.quaternion.setFromUnitVectors(V(0,1,0),D.normalize())
 }
 for(let sign of [-1,1]){
  const wheel=group(bike,0,.435,sign*.93);wheels.push(wheel)
  for(let [radius,thick,color] of [[.336,.106,ink],[.25,.033,glow],[.16,.022,rim]]){
   let geo=shapes['tyre'+radius]??=new T.TorusGeometry(radius,thick,7,24)
   let m=new T.Mesh(geo,materials['rim'+color]??=basic(color));wheel.add(m);m.rotation.y=P/2
  }
  for(let i=0;i<4;i++)part(wheel,10,rim,0,0,0,.066,.52,.045).rotation.x=i*P/4
  part(wheel,2,ink,0,0,0,.227,.25,.227).rotation.z=P/2
  bake95(wheel)
  let x=sign*.155
  link([x,.44,.93],[x,1.29,.53],.085,rim);link([x,.43,-.93],[x,.57,.26],.09,ink)
  link([x,.39,-.16],[x,.99,-.61],.1,paint);link([x,.37,-.39],[x,.62,-1.23],.122,rim)
  link([x,.61,-1.23],[x,.66,-1.34],.09,glow)
  part(bike,4,glow,sign*.216,.82,.26,.08,.25,.74).rotation.x=-.33
 }
 link([-.44,1.29,.53],[.44,1.29,.53],.068,ink)
 part(bike,6,paint,0,.96,.28,.49,.436,.89).rotation.x=-.22
 part(bike,6,ink,0,.865,-.29,.414,.154,.83).rotation.x=.17
 part(bike,4,paint,0,.94,-.72,.42,.26,1.08).rotation.x=.19
 part(bike,6,ink,0,.57,.01,.428,.49,.63)
 for(let j=0;j<4;j++)part(bike,10,rim,0,.46+j*.085,.01,.466,.035,.48)
 part(bike,4,paint,0,1.12,.75,.57,.56,.48)
 part(bike,6,0xfff9bf,0,1.12,.91,.288,.174,.12)
 part(bike,4,ink,0,1.34,.73,.35,.38,.23).rotation.x=-.48
 bake95(bike);bike.visible=false
 return {bike,wheels}
}
function ride95(p,id,focus,master){
 const heavy=id===22,angle=Math.atan2(focus.x-p.x,focus.z-p.z)
 const b=p.bike95={at:t,id,angle,speed:max(0,(dist(p,focus)-.82)/.43),r:heavy?(master?7.5:6):(master?5.8:4.8),hit:new Set(),col:heavy?0xff6422:0x7abfff}
 p.cast94=null;p.inv=max(p.inv,1.24);p.fire=max(p.fire,1.23);p.sl27=null;p.lock24=t+1.26;p.nextBlade=t+1.26;p.boost=0
 p.face=angle;cue34('spin',.44,.66)
 for(let [j,delay] of (heavy?[.93]:[.66,1.04]).entries())later47(delay,()=>{
  if(run!==p||p.bike95!==b)return
  p.shake=prefs.reduce?0:heavy?.21:.1
  cue34(heavy?'boom':'cut'+j,.72,heavy?.81:1.16)
  ring(p.x,p.z,b.col,b.r,.34);break69(p,b.r,null)
  for(let f of foes){
   if(f.hp<=0||split25(f,p)||dist(p,f)>b.r||f.arrive78>t)continue
   harm(f,(heavy?205:114)*power24(p))
   if(f.k!==5&&!f.mid26&&heavy){f.knockX=(f.x-p.x)*4;f.knockZ=(f.z-p.z)*4}
   if(!heavy)f.frozen=max(f.frozen||0,t+.49)
  }
 })
}
function rideStep95(p){
 let b=p.bike95;if(!b)return
 let u=t-b.at
 if(u>1.26||u<0){p.bike95=null;return}
 if(u<.43){
  for(let f of foes)if(f.hp>0&&f.arrive78<=t&&!split25(f,p)&&dist(p,f)<1.85&&!b.hit.has(f)){b.hit.add(f);harm(f,53*power24(p))}
  if(prefs.vfx&&!prefs.reduce&&u>=(b.dust||0)){b.dust=u+.055;spray27(p.x-sin(b.angle),base25(p)+.2,p.z-cos(b.angle),b.col,4)}
 }else{
  let turn=(u-.43)/.83,a=b.angle+turn*P*(b.id===22?2:4)
  let h=sin(turn*P),y=base25(p)+1
  arc48(p.x,y,p.z,a,b.r,3.36,.97*h,b.col,.94)
  if(prefs.vfx&&!prefs.reduce)arc48(p.x,y+.16,p.z,a+.17,b.r*.97,2.9,.25*h,0xffffdb,.93)
 }
}
function animateBike95(q,p,menu){
 const b=!menu&&p?.bike95,u=b?t-b.at:-1
 if(!b||u<0||u>1.26){if(q.mount95)q.mount95.bike.visible=false;return}
 const {bike,wheels}=q.mount95??=cycle95(q,b.id)
 q.blade.visible=false;bike.visible=true
 for(let w of wheels)w.rotation.x=u*27
 let f=min(1,max(0,(u-.43)/.83)),swing=sin(P*f),turn=f*P*(b.id===22?2:4),mount=1-min(1,f*6)
 q.b.rotation.y=turn;q.ch.rotation.set(.39*mount+.18*swing,0,0)
 q.b.position.y=1.01+.12*mount+.23*swing
 for(let [l,k,foot,m] of q.legs){l.rotation.set(-1.24*mount-.22,.06*m,m*(.24+.28*mount));k.rotation.x=1.31*mount+.33;foot.rotation.x=-.13}
 for(let [a,e,m] of q.arms){a.rotation.set(-1.21-.52*swing,0,m*.22);e.rotation.x=-.44}
 // Pivot around the rear frame. Pin the pivot between the two hand sockets
 // while the front wheel sweeps out along the direction of the strike.
 const lift=1-mount,size=min(1,.32+u*7,(1.26-u)*8)*(1+.48*swing)
 const tilt=b.id===22?(-1.19*sin(f*P*1.34)):(-.32-.32*cos(f*P*4))
 bike.rotation.set(-.09*mount+tilt*lift,turn,.92*lift,'YXZ')
 bike.scale.setScalar(size)
 bike.position.set(0,.086*mount,0)
 if(lift>0){
  const grip=q.mount95.grip??=V(),joint=q.mount95.joint??=V()
  grip.set(0,0,0)
  for(let arm of q.arms){
   joint.set(0,0,0)
   for(let node=arm[3];node&&node!==q.o;node=node.parent){node.updateMatrix();joint.applyMatrix4(node.matrix)}
   grip.addScaledVector(joint,.5)
  }
  joint.set(0,.76,-.91).multiplyScalar(size).applyQuaternion(bike.quaternion)
  bike.position.addScaledVector(grip.sub(joint),lift)
 }
}
