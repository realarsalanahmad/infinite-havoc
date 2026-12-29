window.arena99=(()=>{
 const el=id=>document.getElementById(id), google=el('google99'),guest=el('guest99')
 const say=s=>{const n=el('notice99');if(n)n.textContent=s}
 const validHeroes=new Set([0,1,2,3,5,14,16,17,18,19,20,22,23,24,25])
 const safeHero=h=>Number.isInteger(h)&&validHeroes.has(h)?h:19
 const validConfig=cfg=>!!(cfg&&typeof cfg==='object'&&cfg.apiKey&&cfg.databaseURL&&cfg.authDomain&&cfg.projectId&&cfg.appId&&!/YOUR_|COPY_THE_EXACT/i.test([cfg.apiKey,cfg.databaseURL,cfg.authDomain,cfg.projectId,cfg.appId].join(' ')))
 const safePending=raw=>{
  if(!raw||typeof raw!=='object')return null
  const score=Number(raw.score)
  if(!Number.isSafeInteger(score)||score<1||score>999999999)return null
  return {score,hero:safeHero(raw.hero),name:typeof raw.name==='string'?raw.name:''}
 }
 let auth,api,db,d,user,own,unsubscribe=[],started=false,authBusy=false,connected=false,pending=null,inFlight=false,best=0,fail=false,profileBusy=false
 const state={key:'gbRain',rows:[],status:'Local best',online:false,configured:false,friendError:false}
 const refresh=()=>{if(typeof updateBoard99==='function') updateBoard99()}
 function status(){
  state.status=!connected?'Offline · scores pending':fail?'Sync failed · check database rules':inFlight?'Saving score…':'Live · Top 50'
  refresh()
 }
 const path101=k=>d.ref(db,k)
 const playerName=/^[a-zA-Z0-9_]{3,16}$/
 const followers=new Map()
 state.friends=new Map()
 state.profile=null
 const syncFriends=()=>refresh()
 function clearFollowers(){
  for(const off of followers.values())try{off()}catch{}
  followers.clear()
  state.friends.clear()
 }
 function watchFriends(){
  const prefix='friends/'+user.uid
  unsubscribe.push(d.onValue(path101(prefix),snap=>{
   state.friendError=false
   let ids=new Set()
   snap.forEach(child=>{
    const id=child.key,name=child.val()
    if(!playerName.test(name)||id===user.uid)return
    ids.add(id)
    if(followers.has(id)){const existing=state.friends.get(id);if(existing&&!existing.score)existing.name=name;return}
    const row={name,score:0,id:19,failed:false}
    state.friends.set(id,row)
    followers.set(id,d.onValue(path101('scores/'+id),v=>{
      const s=v.val()
      row.failed=false
      row.score=s?.score||0;row.id=safeHero(s?.hero);row.name=s?.name||name;syncFriends()
    },()=>{row.failed=true;syncFriends()}))
   })
   for(const [id,off] of followers)if(!ids.has(id)){try{off()}catch{}followers.delete(id);state.friends.delete(id)}
   syncFriends()
  },()=>{state.friendError=true;refresh()}))
  unsubscribe.push(clearFollowers)
 }
 async function readProfile101(){
  if(!user||profileBusy)return state.profile
  profileBusy=true
  try{
   const val=(await d.get(path101('profiles/'+user.uid))).val()
   if(typeof val==='string'&&playerName.test(val)){
    state.profile=val
    if(pending){pending.name=val;flush()}
   }
   return state.profile
  }finally{profileBusy=false}
 }
 state.claim=async input=>{
  if(!connected)throw Error('Reconnect to verify your name.')
  if(state.profile)return state.profile
  let name=String(input||'').trim()
  if(!playerName.test(name))throw Error('Use 3–16 letters A–Z, numbers or underscores.')
  const key='handles/'+name.toLowerCase()
  const changes={[key]:user.uid,['profiles/'+user.uid]:name}
  try{
   await d.update(d.ref(db),changes)
   state.profile=name
   if(pending){pending.name=name;flush()}
   return name
  }catch{
   try{
    if(await readProfile101())return state.profile
    if((await d.get(path101(key))).val())throw Error('Name already taken. Try another.')
   }catch(e){if(e.message.startsWith('Name already'))throw e}
   throw Error('Could not verify name. Check your connection and database rules.')
  }
 }
 state.findFriend=async input=>{
  if(!connected)throw Error('Reconnect to search.')
  const name=String(input||'').trim()
  if(!playerName.test(name))throw Error('Enter an exact player name.')
  const id=(await d.get(path101('handles/'+name.toLowerCase()))).val()
  if(!id)throw Error('No player found.')
  if(id===user.uid)throw Error('That’s your name.')
  return {id,name:(await d.get(path101('profiles/'+id))).val()}
 }
 state.follow=async(id,name)=>{
  if(!connected)throw Error('Reconnect to change friends.')
  if(!id||id===user?.uid)throw Error('Invalid player.')
  await d.set(path101('friends/'+user.uid+'/'+id),name)
 }
 function listen(){
  state.online=true;state.key='havoc99.'+user.uid
  own=d.ref(db,'scores/'+user.uid)
  const error=()=>{fail=true;status()}
  unsubscribe.push(d.onValue(d.ref(db,'.info/connected'),snap=>{
    connected=snap.val()===true
    if(connected&&!state.profile)readProfile101().catch(()=>{})
    status();flush()
  }),d.onValue(d.query(d.ref(db,'scores'),d.orderByChild('score'),d.limitToLast(50)),snap=>{
    fail=false
    const rows=[]
    snap.forEach(child=>{
      const q=child.val()
      if(q&&typeof q.name==='string'&&Number.isSafeInteger(q.score))rows.push({name:q.name,id:safeHero(q.hero),score:q.score,me:child.key===user.uid})
    })
    rows.sort((a,b)=>b.score-a.score||(a.me?-1:b.me?1:a.name.localeCompare(b.name)))
    state.rows=rows;status()
  },error),d.onValue(own,snap=>{
    fail=false
    const s=snap.val()
    best=s?.score||0;state.best=best;state.bestHero=s?.hero;refresh()
  },error))
  try{
   const saved=JSON.parse(localStorage.getItem(state.key+'.pending'))
   pending=safePending(saved)
   if(saved&&!pending)localStorage.removeItem(state.key+'.pending')
   flush()
  }catch{pending=null}
 }
 async function flush(){
  if(!state.profile||!user||!connected||!pending||inFlight)return
  const row={score:pending.score,hero:safeHero(pending.hero),name:state.profile}
  const refRow=pending
  inFlight=true;status()
  try{
   const result=await d.runTransaction(own,old=>old&&old.score>=row.score?undefined:row,{applyLocally:false})
   fail=false
   if(result?.committed&&row.score>best){best=row.score;state.best=best;state.bestHero=row.hero}
   else if(result?.snapshot){const sv=result.snapshot.val()?.score;if(Number.isSafeInteger(sv)&&sv>best){best=sv;state.best=best}}
   if(pending===refRow){pending=null;try{localStorage.removeItem(state.key+'.pending')}catch{}}
  }catch{fail=true}
  finally{inFlight=false;status();if(pending&&pending!==refRow)flush()}
 }
 state.submit=(score,hero,name)=>{
  if(!user||!Number.isSafeInteger(score)||score<=best||score<1||score>999999999)return
  if(!pending||score>pending.score){
   pending={score,hero:safeHero(hero),name:state.profile||name}
   try{localStorage.setItem(state.key+'.pending',JSON.stringify(pending))}catch{}
  }
  flush()
 }
 state.leave=async()=>{
  if(inFlight&&!confirm('A score is still syncing. Leave and retry at next sign-in?'))return
  try{if(user)await api.signOut(auth)}catch{alert('Could not sign out. Please retry.');return}
  unsubscribe.forEach(fn=>{try{fn()}catch{}});unsubscribe=[];location.reload()
 }
 state.retryConnect=()=>connect()
 async function start99(member){
  if(started)return
  started=true
  el('access99').hidden=true;el('loading99').hidden=false
  document.querySelector('#entry99 h1').textContent='Into the arena'
  const stage=el('stage99'),meter=el('meter99'),fill=el('fill99'),pct=el('pct99'),dots=el('dots99')?.children||[]
  const setProgress=(step,label)=>{
   const p=Math.round(100*step/8)
   if(stage)stage.textContent=label
   if(meter)meter.value=step
   if(fill?.style)fill.style.width=p+'%'
   if(pct)pct.textContent=p+'%'
   for(let k=0;k<dots.length;k++)dots[k]?.classList?.toggle('on',k<step)
  }
  try{
   if(member){user=member;listen();watchFriends()
    setProgress(0,'Syncing profile…')
    try{await Promise.race([readProfile101(),new Promise(r=>setTimeout(r,4500))])}catch{}
   }
   const resources=['Graphics','Models','Crew','Animations','Profile','Effects','Audio','World']
   let error=false,lastErr=''
   const bad=e=>{error=true;lastErr=e?.message||String(e||'boot')}
   window.addEventListener?.('error',bad)
   for(const [i,node] of [...document.querySelectorAll('script[data-part]')].entries()){
    setProgress(i,'Loading '+resources[i]+'…')
    await new Promise(resolve=>setTimeout(resolve,55))
    await new Promise((resolve,reject)=>{
      const s=document.createElement('script')
      if(node.textContent.length){s.textContent=node.textContent;document.body.appendChild(s);resolve()}
      else{s.onload=resolve;s.onerror=reject;s.src=node.dataset.part;document.body.appendChild(s)}
      node.remove()
    })
    setProgress(i+1,i+1===8?'Launching arena…':'Loading '+resources[i]+'…')
    if(error)throw Error(lastErr||'boot')
   }
   window.removeEventListener?.('error',bad)
   if(typeof frame!=='function'||typeof proceed97!=='function')throw Error('startup')
   setProgress(8,'Ready!')
   await new Promise(resolve=>setTimeout(resolve,180))
   el('entry99')?.classList?.add('leaving99')
   await new Promise(resolve=>setTimeout(resolve,260))
   el('entry99').remove()
   if(!ready97)document.getElementById(canFull97()?'enter97':'skip97')?.focus()
  }catch(e){
   console.error?.('Infinite Havoc boot error:',e)
   stage.textContent='Unable to start. Check your connection and WebGL support.'
   let b=document.createElement('button');b.textContent='Retry';b.onclick=()=>location.reload();stage.after(b)
  }
 }
 guest.onclick=()=>{if(!authBusy)start99(null)}
 google.onclick=async()=>{
  if(!auth||started||authBusy)return
  authBusy=true;google.disabled=guest.disabled=true
  try{
   const provider=new api.GoogleAuthProvider()
   provider.setCustomParameters({prompt:'select_account'})
   const result=await api.signInWithPopup(auth,provider)
   await start99(result.user)
  }catch(e){
   say(({'auth/popup-closed-by-user':'Sign-in cancelled. Try again or play as guest.','auth/unauthorized-domain':'Add this site to Firebase authorized domains.','auth/popup-blocked':'Allow popups to sign in with Google.','auth/operation-not-allowed':'Enable Google sign-in in Firebase.'})[e.code]||'Sign-in unavailable. Try again or play as guest.')
  }finally{authBusy=false;google.disabled=guest.disabled=false}
 }
 async function connect(){
  const cfg=window.HAVOC_CONFIG
  state.configured=validConfig(cfg)
  if(location.protocol==='file:'||!state.configured){
    say(location.protocol==='file:'?'Guest mode · Open via HTTPS/localhost for online rankings.':'Guest mode · Add Firebase config in firebase-config.js to enable realtime rankings.');return
  }
  const url='https://www.gstatic.com/firebasejs/11.10.0/firebase-'
  try{
   const [core,a,rtdb]=await Promise.all(['app','auth','database'].map(k=>import(url+k+'.js')))
   if(started)return
   const app=core.initializeApp(cfg)
   api=a;auth=api.getAuth(app);d=rtdb;db=d.getDatabase(app)
   await api.setPersistence(auth,api.inMemoryPersistence)
   say('Sign in to share your player name, hero and best score with other players.')
   google.disabled=false
   api.onAuthStateChanged(auth,u=>{if(user&&u?.uid!==user.uid)location.reload()})
  }catch{say('Online play unavailable. Play as guest or refresh to retry.')}
 }
 window.addEventListener?.('beforeunload',()=>{if(pending&&connected)flush()})
 const earlyTurn=el('turn36')
 if(earlyTurn&&typeof matchMedia==='function'){
  const pm=matchMedia('(orientation:portrait)'),cm=matchMedia('(pointer:coarse)')
  const isFs=()=>document.fullscreenElement||document.webkitFullscreenElement
  const canFs=()=>{const r=document.documentElement;return !!(r?.requestFullscreen&&document.fullscreenEnabled!==false||r?.webkitRequestFullscreen&&document.webkitFullscreenEnabled!==false)}
  const syncTurn=()=>{
   const on=pm.matches&&(cm.matches||navigator?.maxTouchPoints>0||innerWidth<=900)
   earlyTurn.classList.toggle('on',on)
   const fb=el('full36');if(fb){fb.textContent=isFs()?'⛶　Windowed':'⛶　Fullscreen';fb.hidden=!isFs()&&!canFs()}
  }
  const fb=el('full36'),eb=el('exit36')
  if(fb)fb.onclick=async()=>{
   try{
    if(isFs())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
    else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement)
   }catch{const h=el('hint36');if(h)h.textContent='Fullscreen unavailable here'}
   syncTurn()
  }
  if(eb)eb.onclick=()=>{const h=el('hint36');if(h)h.textContent='Rotate your phone to continue'}
  window.addEventListener?.('resize',syncTurn)
  pm.addEventListener?.('change',syncTurn)
  syncTurn()
 }
 connect()
 return state
})()
for(const type of ['contextmenu','dragstart','selectstart'])document.addEventListener?.(type,e=>{
 if(!e.target.closest?.('input:not([type=range]),textarea'))e.preventDefault()
},true)
