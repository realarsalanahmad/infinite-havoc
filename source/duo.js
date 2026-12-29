// Embedded skinned GLBs. Keep the supplied vertex weights, UVs and joint pivots.
// Rest axes are aligned with the game's procedural character controller.
function duo94(id){
 const binary=atob(assets94[id]),raw=new Uint8Array(binary.length);for(let i=0;i<raw.length;i++)raw[i]=binary.charCodeAt(i)
 const length=new DataView(raw.buffer).getUint32(12,true)
 const data=JSON.parse(new TextDecoder().decode(raw.subarray(20,20+length))),start=28+length,skin=data.skins[0]
 function read(i){
  const a=data.accessors[i],v=data.bufferViews[a.bufferView],n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type],Type={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array}[a.componentType]
  return new T.BufferAttribute(new Type(raw.buffer,start+(v.byteOffset||0)+(a.byteOffset||0),n*a.count).slice(),n,!!a.normalized)
 }
 const bounds=data.meshes.map(m=>data.accessors[m.primitives[0].attributes.POSITION]),bottom=Math.min(...bounds.map(a=>a.min[1])),scale=(id===24?2.03:2.26)/(Math.max(...bounds.map(a=>a.max[1]))-bottom)
 const o=group(s),b=group(o,0,1.01),root=group(b,0,-1.01),map={},parent={},ibm=read(skin.inverseBindMatrices).array,loc={},bones=skin.joints.map((i,j)=>{
  let bone=new T.Bone();bone.name=data.nodes[i].name.split(':').pop().split('_')[0];map[bone.name]=bone
  let v=new T.Vector3().setFromMatrixPosition(new T.Matrix4().fromArray(ibm,j*16).invert());v.y-=bottom;loc[i]=v.multiplyScalar(scale);return bone
 })
 data.nodes.forEach((n,i)=>(n.children||[]).forEach(j=>parent[j]=i))
 skin.joints.forEach((i,j)=>{
  let h=parent[i];while(h!=null&&!loc[h])h=parent[h]
  const dad=h==null?root:bones[skin.joints.indexOf(h)],bone=bones[j]
  dad.add(bone);bone.position.copy(loc[i]);if(h!=null)bone.position.sub(loc[h])
 })
 const legs=[],arms=[],fix=[]
 for(let m of [-1,1]){
  const side=m>0?'Left':'Right',joint=name=>map[side+name]
  function pivot(node,y=0){
   const g=group(node.parent);g.position.copy(node.position);g.position.y-=y;g.add(node);node.position.set(0,y,0);return node
  }
  legs.push([pivot(joint('UpLeg'),-.029),joint('Leg'),joint('Foot'),m])
  const arm=joint('Arm'),el=joint('ForeArm'),hand=joint('Hand')
  const swivel=group(arm.parent);swivel.position.copy(arm.position);swivel.add(arm);arm.position.set(0,0,0)
  const elbow=group(el.parent);elbow.position.copy(el.position);elbow.add(el);el.position.set(0,0,0)
  const bend=group(elbow);bend.add(el);const grip=group(hand)
  arms.push([swivel,bend,m,grip]);fix.push(()=>{arm.rotation.z=-m*1.53;elbow.rotation.z=m*1.53;el.rotation.z=-m*1.53;grip.rotation.z=m*1.53})
 }
 o.updateMatrixWorld(true)
 const rig=new T.Skeleton(bones),surfaces=[]
 for(const mesh of data.meshes){
  const p=mesh.primitives[0],g=new T.BufferGeometry()
  for(let [k,n] of Object.entries({POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',WEIGHTS_0:'skinWeight',JOINTS_0:'skinIndex'}))g.setAttribute(n,read(p.attributes[k]))
  g.setIndex(read(p.indices));g.translate(0,-bottom,0);g.scale(scale,scale,scale)
  const mat=data.materials[p.material],img=data.images[data.textures[mat.pbrMetallicRoughness.baseColorTexture.index].source],v=data.bufferViews[img.bufferView]
  let bytes=raw.subarray(start+(v.byteOffset||0),start+(v.byteOffset||0)+v.byteLength),str=''
  for(let i=0;i<bytes.length;i+=16384)str+=String.fromCharCode(...bytes.subarray(i,i+16384))
  const image=new Image(),tex=new T.Texture(image);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping
  image.onload=()=>{tex.needsUpdate=true};image.src='data:'+img.mimeType+';base64,'+btoa(str)
  const material=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,emissiveMap:tex,emissive:0xa6a6a6})
  let model=new T.SkinnedMesh(g,material);model.frustumCulled=false;model.castShadow=true;model.receiveShadow=true;model.bind(rig,new T.Matrix4());model.normalizeSkinWeights();o.add(model);surfaces.push(model)
 }
 fix.forEach(f=>f())
 return {duo:id,o,b,ch:map.Spine,head:map.Head,legs,arms,size:1,grips56:[],tails61:[],blade:group(arms[1][3]),back:group(map.Spine2),paint16:[],surfaces}
}
function ammo94(i){
 const o=new T.Group()
 if(i===24){
  const shape=new T.Shape()
  shape.moveTo(-.36,-.2);shape.quadraticCurveTo(-.45,-.12,-.1,.33);shape.quadraticCurveTo(0,.46,.11,.31);shape.quadraticCurveTo(.39,-.06,.37,-.23);shape.quadraticCurveTo(0,-.31,-.36,-.2)
  const g=shapes.samosa94??=new T.ExtrudeGeometry(shape,{steps:1,depth:.12,bevelSegments:2,bevelThickness:.08,bevelSize:.045,curveSegments:5})
  let parcel=add(o,new T.Mesh(g,materials.pastry94??=new T.MeshStandardMaterial({color:0xffa324,roughness:.74,emissive:0x572400})),0,-.06,0)
  parcel.rotation.x=-P/2
  for(let j=-3;j<=3;j++)part(o,4,0xd96209,j*.103,0,.247-.004*j*j,.14,.19,.095)
  for(let j=-1;j<2;j++)part(o,4,0xffce54,j*.14,.14,.015+.09*sin(j*6+1),.092,.086,.15)
 }else{
  part(o,2,0x412c37,0,0,-.28,.087,.38,.087).rotation.x=P/2
  part(o,10,0xf3b535,0,0,-.09,.28,.062,.07)
  part(o,4,0xdffbff,0,0,.18,.18,.056,.65)
  part(o,4,0x6697cb,-.039,.012,.18,.09,.055,.6)
 }
 return o
}
function radius94(a,p){return (a.air?3.55:a.thrust?4.4:a.stance===2?3.75:a.stance===1?2.32:2.72)+(p.edge69?.85:0)}
function hoop94(x,y,z,r,w,col,alpha,n=44){
 let A,B
 for(let j=0;j<=n;j++){
  const a=j*2*P/n,l=sin(a),m=cos(a),h=Math.max(y,surface25(x+r*l,z+r*m)+.1)
  const C=[x+r*l,h,z+r*m],D=[x+(r-w)*l,h+.03,z+(r-w)*m]
  if(A){tri48(A,B,C,col,alpha);tri48(C,B,D,col,alpha)}
  A=C;B=D
 }
}
function special94(p,id,master){
 const r=(id===24?7:9)+(master?2:0),a=p.cast94
 p.inv=max(p.inv,id===24?.96:.48)
 function hit(j){
  if(run!==p||p.cast94!==a)return
  if(id===24){a.x=p.x;a.z=p.z;a.deck25=p.deck25}
  a.pulse=t;a.j=j;a.points=[]
  let y=base25(a)
  for(let f of foes){
   if(f.hp<=0||f.arrive78>t||split25(f,a)||dist(f,a)>r)continue
   const big=f.k===5||f.mid26||f===p.duel74||f.new26
   if(id===24)harm(f,big?295*power24(p):Math.max(f.hp*4,295*power24(p)))
   else{f.frozen=Math.max(f.frozen||0,t+(big?.16:.83));harm(f,(j===2?113:72)*power24(p))}
   if(a.points.length<7)a.points.push([f.x,base25(f)+.32,f.z])
  }
  ring(a.x,a.z,a.col,r,.42);p.shake=prefs.reduce?0:id===24?.27:.10
  if(id===24){cue34('boom',.8,.77);spray27(a.x,y+.22,a.z,0xffb323,24,2.7)}
  else{cue34('zap',.45,.84+j*.13);if(!j)cue34('boom',.56,.64)}
 }
 if(id===24){cue34('cut2',.46,.85);later47(.72,()=>hit(0))}
 else for(let j=0;j<3;j++)later47(.32+.36*j,()=>hit(j))
 a.r=r
}
function show94(p){
 const a=p.cast94;if(!a)return
 const {id,x,z,col,r}=a,u=t-a.at,v=t-a.pulse,Y0=base25(a)+.14
 if(u<0||u>1.55){p.cast94=null;return}
 const rich=prefs.vfx&&!prefs.reduce
 if(id>=24){
  if(u<(id===24?.72:1.18))hoop94(id===24?p.x:x,id===24?base25(p)+.14:Y0,id===24?p.z:z,r,.095,col,.71)
  if(!(v>=0&&v<.45))return
  let h=1-v/.45
  hoop94(x,Y0+.15,z,r*(1-h*h),.46*h,col,h)
  if(id===24){
   for(let j=0;j<(rich?16:6);j++){
    let b=j*2.4,l=sin(b),m=cos(b),d=r*(1-h*h)*(.62+.38*(j%3)/2)
    stroke48([x+l*.38,Y0,z+m*.38],[x+l*d,Y0+sin(h*P)*(j%4)*.33,z+m*d],.16*h,.025,0xffd581,h)
   }
  }else{
   for(let j=0;j<(rich?8:3);j++){
    let b=j*2.4+a.j*1.23,d=j?r*(.43+.16*(j%4)):0
    let [X,Y,Z]=a.points[j]||[x+d*sin(b),Y0,z+d*cos(b)],A=[X,Y,Z]
    for(let i=1;i<=8;i++){
     let w=i*3+j*14+Math.floor(v*19),B=[X+.64*sin(w)+i*.21*sin(b),Y+1.48*i,Z+.64*cos(1.4*w)]
     if(rich)stroke48(A,B,.23*h,.18*h,0x4a85ff,.65*h)
     stroke48(A,B,.089*h,.068*h,0xe7ffff,h)
     if(i===3&&rich)stroke48(A,[X+1.55*cos(w),Y+.5,Z+sin(w)],.055*h,0,0x81ebff,h)
     A=B
    }
    flare48(X,Y+.54,Z,h*.94,0xbfeeff,h,b)
   }
  }
  return
 }
 if(!rich||u>.84)return
 const f=u/.84,h=sin(f*P),d=1-(1-f)**3
 // Signature shapes are batched with the combat particles.
 const [n,R,style]=({0:[5,6,0],1:[9,2,1],2:[6,3.4,2],3:[5,3,3],5:[2,2,4],6:[3,4,0],8:[7,6,5],14:[12,8,2],15:[6,2.55,2],16:[4,2,4],17:[8,6,5],18:[5,4,1],19:[4,4.3,4],20:[7,5,0],22:[6,6,4],23:[6,3,3]})[id]||[4,3,0]
 const X=id===0||id===15?a.tx:p.x,Z=id===0||id===15?a.tz:p.z,y=surface25(X,Z)+.24
 for(let j=0;j<n;j++){
  let b=j*2*P/n+a.face+(style<=3?f*2:0),l=sin(b),m=cos(b),D=R*(style===0?1-f:d),A=X+l*D,B=Z+m*D
  if(style===0)arc48(X,y+.5+h*(id===6?1:.29),Z,b,D,1.8,.38*h,col,h)
  if(style===1)flare48(A,y+.4+h*(id===1?2:1),B,.55*h,col,h,b)
  if(style===2)stroke48([A,y,B],[A+l*.5,y+h*(1.1+j%3*.47),B+m*.5],h*.27,0,col,h)
  if(style===3)stroke48([A,y,B],[X+l,y+3+h,Z+m],.045,.11,col,h)
  if(style===4)arc48(X,y+.5+j*.36,Z,b+f*5,D,2.4,.52*h,col,h)
  if(style===5){
   let C=[X,y,Z]
   for(let k=1;k<=6;k++){let z1=sin(j+k*4)*.33,E=[X+l*D*k/6+m*z1,y+.06,Z+m*D*k/6-l*z1];stroke48(C,E,.105*h,.064*h,col,h);C=E}
  }
 }
}
function face94(i){
 const m=i===24
 return '<span class="face14 hero35"><svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="12" fill="'+(m?'#ffb439':'#50d6ff')+'"/><g stroke="#30202b" stroke-width="2.2" fill="#ffbc7d"><path fill="'+(m?'#cf2d20':'#ffdd40')+'" d="M2 67Q6 45 32 46Q58 45 62 67Z"/><path d="M16 32C4 18 3 47 17 40M48 32C60 18 61 47 47 40"/><ellipse cx="32" cy="30" rx="'+(m?21:15)+'" ry="25"/>'+(m?'<path fill="#241622" d="M12 20Q3 21 10 36L16 27M52 20Q61 21 54 36L48 27M32 36Q16 31 14 44Q26 46 32 40Q40 46 50 44Q48 31 32 36Z"/>':'<path d="M28 40Q32 45 37 40" fill="none"/>')+'<g fill="white"><circle cx="23" cy="27" r="8"/><circle cx="41" cy="27" r="8"/></g><g fill="#171525"><circle cx="25" cy="27" r="2.5"/><circle cx="39" cy="27" r="2.5"/></g><ellipse cx="32" cy="34" rx="'+(m?8:4)+'" ry="5" fill="#f59451"/></g></svg></span>'
}
function outfit94(q,v){
 const motu=q.duo===24
 if(!q.kit){
  const pads=group(q.ch),belt=group(q.ch),boots=group(q.ch)
  q.kit=[pads,belt,boots]
  for(let [a,,m] of q.arms){
   const ep=part(a,6,0x304769,0,-.038,0,motu?.19:.144,.16,.19)
   const rim=part(a,2,0xe8b851,0,-.076,0,motu?.2:.148,.032,motu?.2:.148)
   ;(pads.links??=[]).push(ep,rim)
  }
  for(let [l,k,f,m] of q.legs){
   const pocket=part(l,10,0x483436,m*(motu?.12:.072),-.12,0,.093,.14,.13)
   ;(belt.links??=[]).push(pocket)
   const boot=part(f,6,0x263546,0,0,.044,motu?.221:.186,.17,.31)
   ;(boots.links??=[]).push(boot)
  }
 }
 q.kit.forEach((g,i)=>g.links.forEach(obj=>obj.visible=v.gear[i]))
 q.trim[1].position.y=motu?.594:.63
 q.trim[0].position.set(0,motu?.52:.55,motu?-.33:-.082)
 const key=v.dyes.join(',')
 if(q.tintKey===key)return
 q.tintKey=key
 const dyes=v.dyes.map(d=>new T.Color(d?dyes16[d]:0xffffff))
 for(let mesh of q.surfaces){
  const geo=mesh.geometry,p=geo.attributes.position
  if(!geo.attributes.color){geo.setAttribute('color',new T.BufferAttribute(new Float32Array(p.count*3),3));mesh.material.vertexColors=true;mesh.material.needsUpdate=true}
  const attr=geo.attributes.color
  for(let j=0;j<p.count;j++){
   const y=p.getY(j),dye=y<(motu?.16:.13)?2:y<(motu?.45:.75)?1:y<(motu?1.31:1.52)?0:-1
   if(dye<0)attr.setXYZ(j,1,1,1)
   else{let c=dyes[dye];attr.setXYZ(j,c.r,c.g,c.b)}
  }
  attr.needsUpdate=true
 }
}
